"""Generate crisp sci-fi .glb models for StronggFall in headless Blender."""
import math
import os
import bpy
import bmesh
from mathutils import Vector, Matrix

OUT_DIR = "/workspace/assets/models"
os.makedirs(OUT_DIR, exist_ok=True)


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def make_mat(name, base_color, metallic=0.5, roughness=0.45, emission=None, emission_strength=0.0):
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    nt = mat.node_tree
    bsdf = nt.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = (*base_color, 1.0)
    bsdf.inputs["Metallic"].default_value = metallic
    bsdf.inputs["Roughness"].default_value = roughness
    if emission is not None and emission_strength > 0.0:
        bsdf.inputs["Emission Color"].default_value = (*emission, 1.0)
        bsdf.inputs["Emission Strength"].default_value = emission_strength
    return mat


def add_uv_and_vcol(obj, top_tint=(1.0, 1.0, 1.0), bot_tint=(0.68, 0.72, 0.78)):
    """Smart box-project UVs and bake vertical AO-like vertex color."""
    mesh = obj.data
    if not mesh.uv_layers:
        mesh.uv_layers.new(name="UVMap")
    uv_layer = mesh.uv_layers.active.data
    verts = mesh.vertices
    zs = [v.co.z for v in verts] or [0.0]
    min_z, max_z = min(zs), max(zs)
    span_z = max(max_z - min_z, 1e-4)

    for poly in mesh.polygons:
        n = poly.normal
        ax, ay, az = abs(n.x), abs(n.y), abs(n.z)
        for li in poly.loop_indices:
            v = verts[mesh.loops[li].vertex_index].co
            if az >= ax and az >= ay:
                uv_layer[li].uv = (v.x * 0.5 + 0.5, v.y * 0.5 + 0.5)
            elif ax >= ay:
                uv_layer[li].uv = (v.y * 0.5 + 0.5, v.z * 0.5 + 0.5)
            else:
                uv_layer[li].uv = (v.x * 0.5 + 0.5, v.z * 0.5 + 0.5)

    if not mesh.color_attributes:
        mesh.color_attributes.new(name="Color", type="BYTE_COLOR", domain="CORNER")
    col_attr = mesh.color_attributes.active_color
    for poly in mesh.polygons:
        for li in poly.loop_indices:
            v = verts[mesh.loops[li].vertex_index].co
            t = max(0.0, min(1.0, (v.z - min_z) / span_z))
            r = bot_tint[0] * (1.0 - t) + top_tint[0] * t
            g = bot_tint[1] * (1.0 - t) + top_tint[1] * t
            b = bot_tint[2] * (1.0 - t) + top_tint[2] * t
            col_attr.data[li].color = (r, g, b, 1.0)


def create_box(name, size, loc=(0, 0, 0), rot=(0, 0, 0), bevel=0.02, mat=None):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    bmesh.ops.scale(bm, vec=Vector(size), verts=bm.verts)
    if bevel > 0:
        bmesh.ops.bevel(
            bm,
            geom=list(bm.edges),
            offset=min(bevel, min(size) * 0.35),
            segments=2,
            affect="EDGES",
        )
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    obj.location = loc
    obj.rotation_euler = rot
    if mat:
        obj.data.materials.append(mat)
    add_uv_and_vcol(obj)
    return obj


def create_cyl(name, r1, r2, depth, segs=16, loc=(0, 0, 0), rot=(0, 0, 0), mat=None):
    bm = bmesh.new()
    bmesh.ops.create_cone(
        bm,
        cap_ends=True,
        cap_tris=False,
        segments=segs,
        radius1=r1,
        radius2=r2,
        depth=depth,
    )
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    obj.location = loc
    obj.rotation_euler = rot
    if mat:
        obj.data.materials.append(mat)
    add_uv_and_vcol(obj)
    return obj


def _set_uniform_vcol(obj, top_tint=(1.0, 1.0, 1.0), bot_tint=(0.86, 0.88, 0.90)):
    mesh = obj.data
    verts = mesh.vertices
    zs = [v.co.z for v in verts] or [0.0]
    min_z, max_z = min(zs), max(zs)
    span_z = max(max_z - min_z, 1e-4)
    if not mesh.color_attributes:
        mesh.color_attributes.new(name="Color", type="BYTE_COLOR", domain="CORNER")
    col_attr = mesh.color_attributes.active_color
    for poly in mesh.polygons:
        for li in poly.loop_indices:
            v = verts[mesh.loops[li].vertex_index].co
            t = max(0.0, min(1.0, (v.z - min_z) / span_z))
            r = bot_tint[0] * (1.0 - t) + top_tint[0] * t
            g = bot_tint[1] * (1.0 - t) + top_tint[1] * t
            b = bot_tint[2] * (1.0 - t) + top_tint[2] * t
            col_attr.data[li].color = (r, g, b, 1.0)


def map_box_uv(obj, side_rect, top_rect=None, end_rect=None):
    """Map box faces cleanly onto (u0, v0, u1, v1) regions in top-left image coords (glTF flipY=false)."""
    mesh = obj.data
    if not mesh.uv_layers:
        mesh.uv_layers.new(name="UVMap")
    uv_layer = mesh.uv_layers.active.data
    verts = mesh.vertices
    xs = [v.co.x for v in verts]
    ys = [v.co.y for v in verts]
    zs = [v.co.z for v in verts]
    min_x, max_x = min(xs), max(xs)
    min_y, max_y = min(ys), max(ys)
    min_z, max_z = min(zs), max(zs)
    sx = max(max_x - min_x, 1e-5)
    sy = max(max_y - min_y, 1e-5)
    sz = max(max_z - min_z, 1e-5)

    t_rect = top_rect if top_rect is not None else side_rect
    e_rect = end_rect if end_rect is not None else t_rect

    for poly in mesh.polygons:
        n = poly.normal
        ax, ay, az = abs(n.x), abs(n.y), abs(n.z)
        if ax >= ay and ax >= az:
            u0, v0, u1, v1 = side_rect
            for li in poly.loop_indices:
                v = verts[mesh.loops[li].vertex_index].co
                tx = (v.y - min_y) / sy
                if n.x > 0:
                    tx = 1.0 - tx
                ty = (max_z - v.z) / sz
                u = u0 + tx * (u1 - u0)
                v_td = v0 + ty * (v1 - v0)
                uv_layer[li].uv = (u, 1.0 - v_td)
        elif az >= ax and az >= ay:
            u0, v0, u1, v1 = t_rect
            for li in poly.loop_indices:
                v = verts[mesh.loops[li].vertex_index].co
                tx = (v.y - min_y) / sy
                ty = (v.x - min_x) / sx
                u = u0 + tx * (u1 - u0)
                v_td = v0 + ty * (v1 - v0)
                uv_layer[li].uv = (u, 1.0 - v_td)
        else:
            u0, v0, u1, v1 = e_rect
            for li in poly.loop_indices:
                v = verts[mesh.loops[li].vertex_index].co
                tx = (v.x - min_x) / sx
                ty = (max_z - v.z) / sz
                u = u0 + tx * (u1 - u0)
                v_td = v0 + ty * (v1 - v0)
                uv_layer[li].uv = (u, 1.0 - v_td)
    _set_uniform_vcol(obj)
    return obj


def map_cyl_uv(obj, side_rect, cap_rect=None, axial_u=True):
    """Map cylinder surface cleanly onto (u0, v0, u1, v1) region in top-left image coords."""
    mesh = obj.data
    if not mesh.uv_layers:
        mesh.uv_layers.new(name="UVMap")
    uv_layer = mesh.uv_layers.active.data
    verts = mesh.vertices
    xs = [v.co.x for v in verts]
    ys = [v.co.y for v in verts]
    zs = [v.co.z for v in verts]
    min_x, max_x = min(xs), max(xs)
    min_y, max_y = min(ys), max(ys)
    min_z, max_z = min(zs), max(zs)
    sx = max(max_x - min_x, 1e-5)
    sy = max(max_y - min_y, 1e-5)
    sz = max(max_z - min_z, 1e-5)

    c_rect = cap_rect if cap_rect is not None else side_rect

    for poly in mesh.polygons:
        n = poly.normal
        if abs(n.z) >= 0.7:
            u0, v0, u1, v1 = c_rect
            for li in poly.loop_indices:
                v = verts[mesh.loops[li].vertex_index].co
                tx = (v.x - min_x) / sx
                ty = (v.y - min_y) / sy
                u = u0 + tx * (u1 - u0)
                v_td = v0 + ty * (v1 - v0)
                uv_layer[li].uv = (u, 1.0 - v_td)
        else:
            u0, v0, u1, v1 = side_rect
            for li in poly.loop_indices:
                v = verts[mesh.loops[li].vertex_index].co
                t_front = 1.0 - (v.z - min_z) / sz
                t_ring = abs(math.atan2(v.y, v.x)) / math.pi
                if axial_u:
                    u = u0 + t_front * (u1 - u0)
                    v_td = v0 + t_ring * (v1 - v0)
                else:
                    u = u0 + t_ring * (u1 - u0)
                    v_td = v0 + t_front * (v1 - v0)
                uv_layer[li].uv = (u, 1.0 - v_td)
    _set_uniform_vcol(obj)
    return obj


def join_parts(parts, final_name, ground_min_z=True):
    bpy.ops.object.select_all(action="DESELECT")
    for p in parts:
        p.select_set(True)
    bpy.context.view_layer.objects.active = parts[0]
    bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)
    if len(parts) > 1:
        bpy.ops.object.join()
    obj = bpy.context.view_layer.objects.active
    obj.name = final_name
    obj.data.name = final_name + "_Mesh"
    if ground_min_z:
        world_zs = [(obj.matrix_world @ v.co).z for v in obj.data.vertices]
        min_z = min(world_zs)
        for v in obj.data.vertices:
            v.co.z -= min_z
        obj.location.z = 0.0
    bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)
    return obj


def export_glb(filename):
    path = os.path.join(OUT_DIR, filename)
    bpy.ops.export_scene.gltf(
        filepath=path,
        export_format="GLB",
        export_lights=False,
        export_cameras=False,
        export_apply=True,
        export_yup=True,
        export_materials="EXPORT",
    )
    print(f"Exported {path}")


def build_weapons():
    clear_scene()
    m_dark = make_mat("WepDarkSteel", (0.11, 0.13, 0.17), metallic=0.86, roughness=0.32)
    m_gunmetal = make_mat("WepGunmetal", (0.28, 0.32, 0.38), metallic=0.80, roughness=0.36)
    m_titanium = make_mat("WepTitanium", (0.48, 0.52, 0.58), metallic=0.84, roughness=0.28)
    m_grip = make_mat("WepGrip", (0.07, 0.08, 0.10), metallic=0.12, roughness=0.82)
    m_orange = make_mat("WepHazardOrange", (0.88, 0.34, 0.06), metallic=0.38, roughness=0.38)
    m_crimson = make_mat("WepCrimsonAccent", (0.72, 0.12, 0.16), metallic=0.45, roughness=0.36)
    m_cobalt = make_mat("WepCobaltTrim", (0.12, 0.32, 0.52), metallic=0.65, roughness=0.34)
    m_cyan_glow = make_mat("WepCyanGlow", (0.15, 0.94, 1.0), metallic=0.1, roughness=0.18, emission=(0.15, 0.94, 1.0), emission_strength=2.6)
    m_amber_glow = make_mat("WepAmberGlow", (1.0, 0.58, 0.12), metallic=0.1, roughness=0.18, emission=(1.0, 0.48, 0.08), emission_strength=2.6)
    m_violet_glow = make_mat("WepVioletGlow", (0.72, 0.28, 1.0), metallic=0.1, roughness=0.18, emission=(0.76, 0.32, 1.0), emission_strength=2.8)

    # Dedicated texture-sheet materials (white base so SRGBColorSpace maps render crisp & true-to-sheet)
    m_blaster_metal = make_mat("BlasterSheetMetal", (1.0, 1.0, 1.0), metallic=0.42, roughness=0.46)
    m_blaster_grip = make_mat("BlasterSheetGrip", (1.0, 1.0, 1.0), metallic=0.12, roughness=0.78)
    m_blaster_glow = make_mat("BlasterSheetGlow", (1.0, 1.0, 1.0), metallic=0.10, roughness=0.26, emission=(1.0, 0.86, 0.28), emission_strength=0.95)

    m_chaingun_metal = make_mat("ChaingunSheetMetal", (1.0, 1.0, 1.0), metallic=0.44, roughness=0.44)
    m_chaingun_barrel = make_mat("ChaingunSheetBarrel", (1.0, 1.0, 1.0), metallic=0.72, roughness=0.28)
    m_chaingun_grip = make_mat("ChaingunSheetGrip", (1.0, 1.0, 1.0), metallic=0.16, roughness=0.76)

    m_shotgun_metal = make_mat("ShotgunSheetMetal", (1.0, 1.0, 1.0), metallic=0.45, roughness=0.44)
    m_shotgun_barrel = make_mat("ShotgunSheetBarrel", (1.0, 1.0, 1.0), metallic=0.70, roughness=0.30)
    m_shotgun_grip = make_mat("ShotgunSheetGrip", (1.0, 1.0, 1.0), metallic=0.14, roughness=0.78)

    m_rocket_metal = make_mat("RocketSheetMetal", (1.0, 1.0, 1.0), metallic=0.40, roughness=0.48)
    m_rocket_barrel = make_mat("RocketSheetBarrel", (1.0, 1.0, 1.0), metallic=0.68, roughness=0.32)
    m_rocket_grip = make_mat("RocketSheetGrip", (1.0, 1.0, 1.0), metallic=0.14, roughness=0.78)

    m_railgun_metal = make_mat("RailgunSheetMetal", (1.0, 1.0, 1.0), metallic=0.46, roughness=0.42)
    m_railgun_barrel = make_mat("RailgunSheetBarrel", (1.0, 1.0, 1.0), metallic=0.72, roughness=0.28)
    m_railgun_grip = make_mat("RailgunSheetGrip", (1.0, 1.0, 1.0), metallic=0.14, roughness=0.78)
    m_railgun_glow = make_mat("RailgunSheetGlow", (1.0, 1.0, 1.0), metallic=0.12, roughness=0.22, emission=(0.22, 0.74, 1.0), emission_strength=1.45)

    m_railgun_parts_metal = make_mat("RailgunPartsMetal", (1.0, 1.0, 1.0), metallic=0.48, roughness=0.42)
    m_railgun_parts_barrel = make_mat("RailgunPartsBarrel", (1.0, 1.0, 1.0), metallic=0.74, roughness=0.28)

    m_grenade_metal = make_mat("GrenadeSheetMetal", (1.0, 1.0, 1.0), metallic=0.44, roughness=0.46)
    m_grenade_barrel = make_mat("GrenadeSheetBarrel", (1.0, 1.0, 1.0), metallic=0.70, roughness=0.30)
    m_grenade_grip = make_mat("GrenadeSheetGrip", (1.0, 1.0, 1.0), metallic=0.14, roughness=0.78)

    # export_yup=True maps Blender (X, Y, Z) -> Three (X, Z, -Y).
    # Build weapons pointing along +Y in Blender so they point along -Z in Three.js.

    # =========================================================================
    # 1. BLÁSTER DE PULSO (Twin-Rail Industrial Plasma Carbine)
    #    UV-mapped to assets/textures/weapon_blaster_sheet.jpg
    # =========================================================================
    uv_b_dark = (0.34, 0.015, 0.492, 0.21)        # Worn dark riveted metal plate
    uv_b_plate2 = (0.508, 0.015, 0.658, 0.235)    # Symmetric riveted metal shroud
    uv_b_body = (0.012, 0.268, 0.312, 0.472)      # Yellow-black hazard-striped worn metal body
    uv_b_hazard = (0.672, 0.095, 0.852, 0.248)    # Hazard stripes + glowing yellow energy conduit
    uv_b_hstripe = (0.672, 0.158, 0.852, 0.325)   # Pure yellow-black hazard stripes
    uv_b_vents = (0.508, 0.262, 0.658, 0.488)     # Dark metal cooling vents with yellow glow
    uv_b_vent_glow = (0.522, 0.368, 0.642, 0.472) # Glowing yellow vertical vents
    uv_b_coil = (0.366, 0.238, 0.464, 0.314)      # Glowing yellow energy coil
    uv_b_cell = (0.292, 0.658, 0.354, 0.722)      # Glowing yellow energy cell
    uv_b_grip = (0.276, 0.765, 0.320, 0.982)      # Ribbed tactical grip
    uv_b_mag = (0.398, 0.765, 0.492, 0.982)       # Dark worn metal mag plate
    uv_b_muzzle = (0.398, 0.518, 0.492, 0.632)    # Dark slotted metal
    uv_b_shroud_c = (0.658, 0.518, 0.882, 0.602)  # Perforated barrel shroud
    uv_b_barrel = (0.508, 0.802, 0.982, 0.888)    # Gunmetal barrel w/ hazard collar & brass ring

    b_parts = [
        # Main layered receiver & angled rear stock cap
        map_box_uv(create_box("b_receiver", (0.105, 0.38, 0.115), (0, 0.04, 0.015), bevel=0.014, mat=m_blaster_metal), uv_b_body, uv_b_dark, uv_b_dark),
        map_box_uv(create_box("b_stock_cap", (0.095, 0.14, 0.10), (0, -0.17, -0.005), (-0.12, 0, 0), bevel=0.012, mat=m_blaster_grip), uv_b_dark, uv_b_dark, uv_b_dark),
        map_box_uv(create_box("b_upper_shroud", (0.092, 0.42, 0.048), (0, 0.11, 0.088), bevel=0.009, mat=m_blaster_metal), uv_b_hazard, uv_b_plate2, uv_b_dark),
        map_box_uv(create_box("b_cobalt_plate_l", (0.014, 0.24, 0.068), (-0.056, 0.04, 0.02), bevel=0.004, mat=m_blaster_metal), uv_b_hstripe, uv_b_dark, uv_b_dark),
        map_box_uv(create_box("b_cobalt_plate_r", (0.014, 0.24, 0.068), (0.056, 0.04, 0.02), bevel=0.004, mat=m_blaster_metal), uv_b_hstripe, uv_b_dark, uv_b_dark),
        # Lower tactical handguard & energy cell magazine
        map_box_uv(create_box("b_handguard", (0.084, 0.28, 0.052), (0, 0.26, -0.028), bevel=0.008, mat=m_blaster_metal), uv_b_vents, uv_b_plate2, uv_b_dark),
        map_cyl_uv(create_cyl("b_under_cap", 0.024, 0.024, 0.22, 12, (0, 0.30, -0.052), (math.pi / 2, 0, 0), mat=m_blaster_metal), uv_b_shroud_c, uv_b_dark),
        map_box_uv(create_box("b_mag_well", (0.062, 0.095, 0.12), (0, 0.07, -0.085), (-0.18, 0, 0), bevel=0.008, mat=m_blaster_grip), uv_b_mag, uv_b_dark, uv_b_mag),
        map_box_uv(create_box("b_mag_glow", (0.066, 0.026, 0.065), (0, 0.07, -0.092), (-0.18, 0, 0), bevel=0.003, mat=m_blaster_glow), uv_b_cell, uv_b_cell, uv_b_cell),
        # Main fluted barrel + twin accelerator rails
        map_cyl_uv(create_cyl("b_barrel", 0.028, 0.024, 0.36, 14, (0, 0.38, 0.028), (math.pi / 2, 0, 0), mat=m_blaster_metal), uv_b_barrel, uv_b_dark),
        map_box_uv(create_box("b_rail_top", (0.036, 0.22, 0.020), (0, 0.41, 0.066), bevel=0.004, mat=m_blaster_metal), uv_b_plate2, uv_b_plate2, uv_b_dark),
        map_box_uv(create_box("b_rail_bot", (0.036, 0.20, 0.020), (0, 0.40, -0.008), bevel=0.004, mat=m_blaster_metal), uv_b_plate2, uv_b_plate2, uv_b_dark),
        # Split-prong muzzle brake + inner glowing yellow plasma emitter ring
        map_box_uv(create_box("b_muzzle_l", (0.016, 0.085, 0.056), (-0.036, 0.54, 0.028), bevel=0.004, mat=m_blaster_metal), uv_b_muzzle, uv_b_dark, uv_b_dark),
        map_box_uv(create_box("b_muzzle_r", (0.016, 0.085, 0.056), (0.036, 0.54, 0.028), bevel=0.004, mat=m_blaster_metal), uv_b_muzzle, uv_b_dark, uv_b_dark),
        map_cyl_uv(create_cyl("b_muzzle_ring", 0.035, 0.032, 0.032, 14, (0, 0.52, 0.028), (math.pi / 2, 0, 0), mat=m_blaster_glow), uv_b_coil, uv_b_coil),
        # Recessed glowing yellow plasma energy coils (sides + top spine)
        map_box_uv(create_box("b_core_l", (0.014, 0.22, 0.024), (-0.058, 0.22, 0.035), bevel=0.003, mat=m_blaster_glow), uv_b_coil, uv_b_coil, uv_b_coil),
        map_box_uv(create_box("b_core_r", (0.014, 0.22, 0.024), (0.058, 0.22, 0.035), bevel=0.003, mat=m_blaster_glow), uv_b_coil, uv_b_coil, uv_b_coil),
        map_box_uv(create_box("b_spine_glow", (0.026, 0.18, 0.012), (0, 0.20, 0.112), bevel=0.002, mat=m_blaster_glow), uv_b_vent_glow, uv_b_vent_glow, uv_b_vent_glow),
        # Holographic open-frame optic sight
        map_box_uv(create_box("b_sight_base", (0.052, 0.13, 0.018), (0, 0.02, 0.118), bevel=0.004, mat=m_blaster_metal), uv_b_dark, uv_b_dark, uv_b_dark),
        map_box_uv(create_box("b_sight_l", (0.010, 0.085, 0.048), (-0.024, 0.03, 0.148), bevel=0.002, mat=m_blaster_metal), uv_b_plate2, uv_b_dark, uv_b_dark),
        map_box_uv(create_box("b_sight_r", (0.010, 0.085, 0.048), (0.024, 0.03, 0.148), bevel=0.002, mat=m_blaster_metal), uv_b_plate2, uv_b_dark, uv_b_dark),
        map_box_uv(create_box("b_sight_top", (0.058, 0.065, 0.010), (0, 0.03, 0.172), bevel=0.002, mat=m_blaster_metal), uv_b_dark, uv_b_plate2, uv_b_dark),
        map_box_uv(create_box("b_sight_dot", (0.008, 0.008, 0.016), (0, 0.05, 0.142), bevel=0.001, mat=m_blaster_glow), uv_b_coil, uv_b_coil, uv_b_coil),
        # Ergonomic ribbed grip + trigger guard
        map_box_uv(create_box("b_grip", (0.056, 0.082, 0.155), (0, -0.09, -0.095), (0.28, 0, 0), bevel=0.009, mat=m_blaster_grip), uv_b_grip, uv_b_dark, uv_b_grip),
        map_box_uv(create_box("b_tguard", (0.024, 0.095, 0.014), (0, -0.01, -0.072), bevel=0.003, mat=m_blaster_metal), uv_b_dark, uv_b_dark, uv_b_dark),
    ]
    # Glowing yellow cooling vent louvers along mid-shroud
    for i in range(4):
        vy = 0.18 + i * 0.042
        b_parts.append(map_box_uv(create_box(f"b_vent_l_{i}", (0.016, 0.018, 0.044), (-0.048, vy, 0.078), (0, 0, 0.18), bevel=0.002, mat=m_blaster_glow), uv_b_vent_glow, uv_b_vent_glow, uv_b_vent_glow))
        b_parts.append(map_box_uv(create_box(f"b_vent_r_{i}", (0.016, 0.018, 0.044), (0.048, vy, 0.078), (0, 0, -0.18), bevel=0.002, mat=m_blaster_glow), uv_b_vent_glow, uv_b_vent_glow, uv_b_vent_glow))

    w1 = join_parts(b_parts, "Weapon_Blaster", ground_min_z=False)
    w1.location = (0, 0, 0)

    # =========================================================================
    # 2. LANZACOHETES (Wuschelkopf RF-09 Heavy Industrial Ordnance Launcher)
    #    UV-mapped to assets/textures/weapon_rocket_sheet.jpg
    # =========================================================================
    uv_rl_wuschel = (0.006, 0.506, 0.306, 0.742)   # WUSCHELKOPF / RF-09 HEAVY ROCKET LAUNCHER
    uv_rl_rf09 = (0.006, 0.754, 0.306, 0.990)      # RF-09 / CAUTION: BACKBLAST
    uv_rl_chamber = (0.320, 0.506, 0.658, 0.742)   # Exposed twin-rocket warhead feed bay
    uv_rl_breech = (0.336, 0.276, 0.580, 0.494)    # Heavy mechanical ordnance breech cylinder
    uv_rl_scorch = (0.338, 0.008, 0.514, 0.260)    # Blast-scorched vented armor plate
    uv_rl_top_arm = (0.008, 0.008, 0.328, 0.264)   # Riveted olive-drab heavy armor plating
    uv_rl_mid_arm = (0.070, 0.278, 0.244, 0.494)   # Bolted armored side plate with louvers
    uv_rl_warn_plt = (0.670, 0.284, 0.830, 0.406)  # Olive-drab plate with yellow warning triangles
    uv_rl_hazard1 = (0.670, 0.422, 0.830, 0.492)   # Weathered yellow-black hazard stripes
    uv_rl_hazard2 = (0.670, 0.824, 0.844, 0.928)   # Bold weathered yellow-black hazard stripe block
    uv_rl_hazard3 = (0.320, 0.756, 0.496, 0.822)   # Slim weathered yellow-black hazard stripe band
    uv_rl_crate = (0.670, 0.508, 0.786, 0.702)     # X-braced heavy armored square cap
    uv_rl_hose = (0.680, 0.238, 0.808, 0.270)      # Corrugated dark hydraulic hose/piston tube
    uv_rl_rib_cyl = (0.672, 0.716, 0.780, 0.762)   # Ribbed cylindrical mechanical collar
    uv_rl_grip = (0.628, 0.780, 0.656, 0.982)      # Ribbed dark tactical grip
    uv_rl_vent_box = (0.662, 0.010, 0.852, 0.220)  # Exposed hydraulic/wiring mechanical housing
    uv_rl_cap = (0.008, 0.280, 0.060, 0.380)       # Heavy round mechanical gear/exhaust ring

    r_parts = [
        # Heavy main launch tube + ribbed locking collars
        map_cyl_uv(create_cyl("r_tube_main", 0.078, 0.076, 0.66, 16, (0, 0.16, 0.052), (math.pi / 2, 0, 0), mat=m_rocket_metal), uv_rl_top_arm, uv_rl_cap),
        map_cyl_uv(create_cyl("r_tube_collar1", 0.090, 0.090, 0.048, 12, (0, 0.02, 0.052), (math.pi / 2, 0, 0), mat=m_rocket_barrel), uv_rl_rib_cyl, uv_rl_cap),
        map_cyl_uv(create_cyl("r_tube_collar2", 0.090, 0.090, 0.048, 12, (0, 0.28, 0.052), (math.pi / 2, 0, 0), mat=m_rocket_barrel), uv_rl_rib_cyl, uv_rl_cap),
        # Flared industrial muzzle brake with hazard-stripe ring & blast-scorched lip
        map_cyl_uv(create_cyl("r_muzzle_outer", 0.098, 0.092, 0.11, 12, (0, 0.51, 0.052), (math.pi / 2, 0, 0), mat=m_rocket_metal), uv_rl_hazard2, uv_rl_cap),
        map_cyl_uv(create_cyl("r_muzzle_lip", 0.104, 0.096, 0.036, 12, (0, 0.57, 0.052), (math.pi / 2, 0, 0), mat=m_rocket_barrel), uv_rl_scorch, uv_rl_cap),
        create_cyl("r_muzzle_glow", 0.072, 0.072, 0.025, 12, (0, 0.56, 0.052), (math.pi / 2, 0, 0), mat=m_amber_glow),
        # Rear venturi exhaust cone & backblast hazard ring
        map_cyl_uv(create_cyl("r_back_cone", 0.094, 0.070, 0.11, 14, (0, -0.21, 0.052), (math.pi / 2, 0, 0), mat=m_rocket_barrel), uv_rl_scorch, uv_rl_cap),
        map_cyl_uv(create_cyl("r_back_ring", 0.098, 0.098, 0.026, 14, (0, -0.26, 0.052), (math.pi / 2, 0, 0), mat=m_rocket_metal), uv_rl_hazard3, uv_rl_cap),
        # Armored lower chassis & WUSCHELKOPF / RF-09 side armor plates
        map_box_uv(create_box("r_housing", (0.142, 0.38, 0.115), (0, 0.08, -0.026), bevel=0.014, mat=m_rocket_metal), uv_rl_rf09, uv_rl_chamber, uv_rl_crate),
        map_box_uv(create_box("r_armor_l", (0.024, 0.28, 0.095), (-0.082, 0.14, 0.042), bevel=0.006, mat=m_rocket_metal), uv_rl_wuschel, uv_rl_warn_plt, uv_rl_crate),
        map_box_uv(create_box("r_armor_r", (0.024, 0.28, 0.095), (0.082, 0.14, 0.042), bevel=0.006, mat=m_rocket_metal), uv_rl_rf09, uv_rl_warn_plt, uv_rl_crate),
        # Side hydraulic recoil pistons
        map_cyl_uv(create_cyl("r_piston_l", 0.015, 0.015, 0.26, 10, (-0.086, 0.36, 0.012), (math.pi / 2, 0, 0), mat=m_rocket_barrel), uv_rl_hose, uv_rl_cap),
        map_cyl_uv(create_cyl("r_piston_r", 0.015, 0.015, 0.26, 10, (0.086, 0.36, 0.012), (math.pi / 2, 0, 0), mat=m_rocket_barrel), uv_rl_hose, uv_rl_cap),
        # Side rotary warhead drum magazine (left side for strong silhouette)
        map_cyl_uv(create_cyl("r_drum", 0.068, 0.068, 0.11, 12, (-0.095, -0.04, -0.02), (0, math.pi / 2, 0), mat=m_rocket_metal), uv_rl_breech, uv_rl_cap),
        map_cyl_uv(create_cyl("r_drum_cap", 0.048, 0.048, 0.122, 12, (-0.095, -0.04, -0.02), (0, math.pi / 2, 0), mat=m_rocket_metal), uv_rl_hazard1, uv_rl_cap),
        # Top carry handle rail & optical lock-on targeter
        map_box_uv(create_box("r_top_rail", (0.056, 0.28, 0.022), (0, 0.15, 0.140), bevel=0.005, mat=m_rocket_metal), uv_rl_hazard3, uv_rl_chamber, uv_rl_crate),
        map_box_uv(create_box("r_optic_body", (0.064, 0.14, 0.068), (-0.052, 0.10, 0.152), bevel=0.008, mat=m_rocket_metal), uv_rl_vent_box, uv_rl_mid_arm, uv_rl_crate),
        create_cyl("r_optic_lens", 0.024, 0.024, 0.022, 12, (-0.052, 0.172, 0.152), (math.pi / 2, 0, 0), mat=m_amber_glow),
        # Slim glowing thermal / charge strips tucked along upper armor edge so WUSCHELKOPF stays clear
        create_box("r_glow_l", (0.010, 0.20, 0.012), (-0.094, 0.14, 0.090), bevel=0.002, mat=m_amber_glow),
        create_box("r_glow_r", (0.010, 0.20, 0.012), (0.094, 0.14, 0.090), bevel=0.002, mat=m_amber_glow),
        # Rear pistol grip + forward angled foregrip
        map_box_uv(create_box("r_grip", (0.064, 0.088, 0.155), (0, -0.05, -0.125), (0.24, 0, 0), bevel=0.01, mat=m_rocket_grip), uv_rl_grip, uv_rl_crate, uv_rl_grip),
        map_box_uv(create_box("r_foregrip", (0.052, 0.068, 0.125), (0, 0.22, -0.115), (-0.20, 0, 0), bevel=0.008, mat=m_rocket_grip), uv_rl_grip, uv_rl_crate, uv_rl_grip),
    ]
    # Muzzle heat-vent fins
    for i in range(3):
        vy = 0.45 + i * 0.036
        r_parts.append(map_box_uv(create_box(f"r_mvent_t_{i}", (0.065, 0.014, 0.024), (0, vy, 0.142), bevel=0.002, mat=m_rocket_barrel), uv_rl_scorch, uv_rl_scorch, uv_rl_scorch))

    w2 = join_parts(r_parts, "Weapon_Rocket", ground_min_z=False)
    w2.location = (1.5, 0, 0)

    # =========================================================================
    # 3. CAÑÓN DE RIEL (Precision Electromagnetic Rail Accelerator)
    #    UV-mapped to assets/textures/weapon_railgun_sheet.jpg (primary) &
    #    assets/textures/weapon_railgun_parts_sheet.jpg (accel rails & XP-04 plate)
    # =========================================================================
    # Sheet 1: weapon_railgun_sheet.jpg
    uv_rg_recv_u = (0.006, 0.010, 0.402, 0.242)    # Heavy riveted upper receiver armor
    uv_rg_recv_l = (0.006, 0.282, 0.402, 0.486)    # Heavy lower receiver armor frame
    uv_rg_hazard1 = (0.006, 0.504, 0.330, 0.746)   # CAUTION / HIGH VOLTAGE / RAILGUN-02 / DANGER
    uv_rg_hazard2 = (0.006, 0.754, 0.330, 0.992)   # CAUTION HIGH VOLTAGE / TRN-90-RG
    uv_rg_coil_top = (0.504, 0.010, 0.846, 0.244)  # Full glowing blue plasma coil housing (top)
    uv_rg_coil_bot = (0.504, 0.258, 0.846, 0.494)  # Full glowing blue plasma coil housing (bottom)
    uv_rg_coil_core = (0.580, 0.072, 0.768, 0.184) # Pure electric blue plasma coil core
    uv_rg_box_plate = (0.336, 0.506, 0.496, 0.746) # Reinforced dark steel structural panel
    uv_rg_bat_cyl = (0.504, 0.632, 0.650, 0.746)   # High-voltage battery canister w/ warning label
    uv_rg_vents = (0.504, 0.882, 0.746, 0.992)     # Perforated cooling vent shroud
    uv_rg_scope = (0.754, 0.638, 0.938, 0.750)     # Precision tactical scope barrel & turrets
    uv_rg_scope_hd = (0.504, 0.756, 0.746, 0.872)  # Dark vented scope mount & hood metal
    uv_rg_grip = (0.338, 0.762, 0.392, 0.988)      # Ergonomic diamond-textured pistol grip
    uv_rg_knurl = (0.398, 0.790, 0.442, 0.986)     # Diamond-knurled grip texture
    uv_rg_cap = (0.658, 0.632, 0.720, 0.744)       # Round heavy steel mechanical cap

    # Sheet 2: weapon_railgun_parts_sheet.jpg
    uv_rgp_xp04 = (0.008, 0.518, 0.326, 0.800)     # RAILGUN XP-04 / TERRAN MIL-SPEC side plate
    uv_rgp_rail_u = (0.530, 0.178, 0.820, 0.244)   # Slotted electromagnetic accelerator rail (upper)
    uv_rgp_rail_l = (0.530, 0.258, 0.820, 0.324)   # Slotted electromagnetic accelerator rail (lower)
    uv_rgp_shroud = (0.530, 0.018, 0.822, 0.148)   # Vented heavy barrel shroud / under-spine
    uv_rgp_metal = (0.766, 0.356, 0.896, 0.428)    # Clean weathered dark alloy metal plate

    rg_parts = [
        # Sculpted heavy rear chassis, XP-04 / RAILGUN-02 side armor & high-voltage battery pack
        map_box_uv(create_box("rg_chassis", (0.115, 0.42, 0.125), (0, 0.01, 0.012), bevel=0.014, mat=m_railgun_metal), uv_rg_recv_u, uv_rg_recv_l, uv_rg_box_plate),
        map_box_uv(create_box("rg_hazard_l", (0.016, 0.24, 0.078), (-0.062, -0.02, 0.015), bevel=0.004, mat=m_railgun_metal), uv_rg_hazard1, uv_rg_box_plate, uv_rg_box_plate),
        map_box_uv(create_box("rg_hazard_r", (0.016, 0.24, 0.078), (0.062, -0.02, 0.015), bevel=0.004, mat=m_railgun_parts_metal), uv_rgp_xp04, uv_rgp_metal, uv_rgp_metal),
        map_box_uv(create_box("rg_cheek_rest", (0.092, 0.16, 0.045), (0, -0.14, 0.082), bevel=0.008, mat=m_railgun_metal), uv_rg_hazard2, uv_rg_box_plate, uv_rg_box_plate),
        map_box_uv(create_box("rg_battery", (0.086, 0.14, 0.095), (0, -0.04, -0.072), bevel=0.009, mat=m_railgun_metal), uv_rg_bat_cyl, uv_rg_vents, uv_rg_box_plate),
        map_box_uv(create_box("rg_bat_glow_l", (0.012, 0.095, 0.020), (-0.046, -0.04, -0.072), bevel=0.002, mat=m_railgun_glow), uv_rg_coil_core, uv_rg_coil_core, uv_rg_coil_core),
        map_box_uv(create_box("rg_bat_glow_r", (0.012, 0.095, 0.020), (0.046, -0.04, -0.072), bevel=0.002, mat=m_railgun_glow), uv_rg_coil_core, uv_rg_coil_core, uv_rg_coil_core),
        # Dual extended slotted magnetic accelerator rails (ACCEL_RAILS from sheet 2)
        map_box_uv(create_box("rg_rail_l", (0.028, 0.62, 0.056), (-0.048, 0.40, 0.038), bevel=0.006, mat=m_railgun_parts_barrel), uv_rgp_rail_u, uv_rgp_metal, uv_rgp_metal),
        map_box_uv(create_box("rg_rail_r", (0.028, 0.62, 0.056), (0.048, 0.40, 0.038), bevel=0.006, mat=m_railgun_parts_barrel), uv_rgp_rail_l, uv_rgp_metal, uv_rgp_metal),
        map_box_uv(create_box("rg_rail_trim_l", (0.014, 0.56, 0.022), (-0.062, 0.42, 0.052), bevel=0.003, mat=m_railgun_glow), uv_rg_coil_top, uv_rg_coil_core, uv_rg_coil_core),
        map_box_uv(create_box("rg_rail_trim_r", (0.014, 0.56, 0.022), (0.062, 0.42, 0.052), bevel=0.003, mat=m_railgun_glow), uv_rg_coil_bot, uv_rg_coil_core, uv_rg_coil_core),
        map_box_uv(create_box("rg_under_spine", (0.064, 0.46, 0.034), (0, 0.34, -0.024), bevel=0.006, mat=m_railgun_parts_metal), uv_rgp_shroud, uv_rgp_shroud, uv_rgp_metal),
        # Central suspended glowing electric-blue plasma accelerator core
        map_cyl_uv(create_cyl("rg_core", 0.019, 0.019, 0.62, 14, (0, 0.40, 0.038), (math.pi / 2, 0, 0), mat=m_railgun_glow), uv_rg_coil_core, uv_rg_cap),
        # Precision elevated rail-scope with angled sunshade hood & glowing blue/cyan optics
        map_box_uv(create_box("rg_scope_mount", (0.044, 0.16, 0.032), (0, 0.07, 0.092), bevel=0.005, mat=m_railgun_metal), uv_rg_scope_hd, uv_rg_box_plate, uv_rg_box_plate),
        map_cyl_uv(create_cyl("rg_scope_tube", 0.026, 0.030, 0.24, 14, (0, 0.08, 0.132), (math.pi / 2, 0, 0), mat=m_railgun_barrel), uv_rg_scope, uv_rg_cap),
        map_cyl_uv(create_cyl("rg_scope_hood", 0.034, 0.032, 0.065, 14, (0, 0.21, 0.132), (math.pi / 2, 0, 0), mat=m_railgun_metal), uv_rg_scope_hd, uv_rg_cap),
        create_cyl("rg_scope_lens_f", 0.024, 0.024, 0.012, 12, (0, 0.23, 0.132), (math.pi / 2, 0, 0), mat=m_cyan_glow),
        create_cyl("rg_scope_lens_b", 0.020, 0.020, 0.012, 12, (0, -0.04, 0.132), (math.pi / 2, 0, 0), mat=m_cyan_glow),
        # Ergonomic diamond-textured grip + trigger guard
        map_box_uv(create_box("rg_grip", (0.058, 0.085, 0.155), (0, -0.10, -0.10), (0.26, 0, 0), bevel=0.009, mat=m_railgun_grip), uv_rg_grip, uv_rg_knurl, uv_rg_knurl),
        map_box_uv(create_box("rg_tguard", (0.024, 0.095, 0.014), (0, -0.02, -0.075), bevel=0.003, mat=m_railgun_metal), uv_rg_box_plate, uv_rg_box_plate, uv_rg_box_plate),
    ]
    # 4 Sculpted electromagnetic accelerator coil collars with glowing blue plasma rings
    for i, cy in enumerate([0.24, 0.38, 0.52, 0.65]):
        rg_parts.append(map_box_uv(create_box(f"rg_coil_frame_t_{i}", (0.134, 0.034, 0.022), (0, cy, 0.082), bevel=0.004, mat=m_railgun_metal), uv_rg_vents, uv_rg_box_plate, uv_rg_box_plate))
        rg_parts.append(map_box_uv(create_box(f"rg_coil_frame_b_{i}", (0.134, 0.034, 0.022), (0, cy, -0.004), bevel=0.004, mat=m_railgun_metal), uv_rg_vents, uv_rg_box_plate, uv_rg_box_plate))
        rg_parts.append(map_box_uv(create_box(f"rg_coil_glow_l_{i}", (0.014, 0.026, 0.072), (-0.066, cy, 0.038), bevel=0.002, mat=m_railgun_glow), uv_rg_coil_core, uv_rg_coil_core, uv_rg_coil_core))
        rg_parts.append(map_box_uv(create_box(f"rg_coil_glow_r_{i}", (0.014, 0.026, 0.072), (0.066, cy, 0.038), bevel=0.002, mat=m_railgun_glow), uv_rg_coil_core, uv_rg_coil_core, uv_rg_coil_core))

    w3 = join_parts(rg_parts, "Weapon_Railgun", ground_min_z=False)
    w3.location = (3.0, 0, 0)

    # =========================================================================
    # 4. ESCOPETA TÁCTICA (Ospen RF-12 TAC Heavy Pump-Action Combat Shotgun)
    #    UV-mapped to assets/textures/weapon_shotgun_sheet.jpg
    # =========================================================================
    uv_sg_recv_ospen = (0.044, 0.130, 0.310, 0.278)  # Upper receiver with OSPEN stencil & ejection port
    uv_sg_recv_rf12 = (0.044, 0.334, 0.310, 0.480)   # Lower receiver with RF-12 TAC & CAUTION stencil
    uv_sg_heatshield = (0.326, 0.124, 0.732, 0.190)  # Perforated ventilated heatshield barrel shroud
    uv_sg_magtube = (0.208, 0.550, 0.406, 0.612)     # Cylindrical worn steel magazine tube
    uv_sg_pump = (0.434, 0.410, 0.618, 0.512)        # Ribbed tactical pump forend grip
    uv_sg_picatinny = (0.174, 0.014, 0.312, 0.066)   # Top picatinny tactical rail
    uv_sg_rib = (0.442, 0.594, 0.642, 0.686)         # Chunky tactical top handguard / rail block
    uv_sg_choke = (0.750, 0.138, 0.810, 0.200)       # Slotted muzzle brake / choke
    uv_sg_stock = (0.490, 0.754, 0.652, 0.936)       # Hazard-striped weathered tactical stock
    uv_sg_grip = (0.452, 0.428, 0.598, 0.500)        # Ribbed dark polymer grip surface
    uv_sg_shell_red = (0.802, 0.578, 0.824, 0.718)   # Red & brass 12-gauge shotgun shell
    uv_sg_metal_rust = (0.010, 0.660, 0.316, 0.738)  # Weathered rusted dark gunmetal plate
    uv_sg_vent = (0.618, 0.012, 0.764, 0.070)        # Slotted steel vent plate
    uv_sg_cap = (0.622, 0.230, 0.728, 0.288)         # Dark steel cylinder end cap

    sg_parts = [
        # Heavy receiver & rear hazard-striped tactical stock
        map_box_uv(create_box("sg_receiver", (0.118, 0.36, 0.122), (0, 0.02, 0.015), bevel=0.014, mat=m_shotgun_metal), uv_sg_recv_rf12, uv_sg_metal_rust, uv_sg_metal_rust),
        map_box_uv(create_box("sg_stock", (0.092, 0.18, 0.105), (0, -0.20, -0.015), (-0.10, 0, 0), bevel=0.012, mat=m_shotgun_grip), uv_sg_stock, uv_sg_metal_rust, uv_sg_metal_rust),
        map_box_uv(create_box("sg_top_rib", (0.072, 0.56, 0.026), (0, 0.22, 0.088), bevel=0.006, mat=m_shotgun_metal), uv_sg_rib, uv_sg_picatinny, uv_sg_metal_rust),
        # Ventilated heatshield main barrel + under-barrel magazine tube + slotted choke
        map_cyl_uv(create_cyl("sg_barrel_top", 0.036, 0.034, 0.48, 14, (0, 0.38, 0.052), (math.pi / 2, 0, 0), mat=m_shotgun_barrel), uv_sg_heatshield, uv_sg_cap),
        map_cyl_uv(create_cyl("sg_mag_tube", 0.032, 0.032, 0.44, 14, (0, 0.35, -0.016), (math.pi / 2, 0, 0), mat=m_shotgun_barrel), uv_sg_magtube, uv_sg_cap),
        map_box_uv(create_box("sg_muzzle_choke", (0.095, 0.085, 0.098), (0, 0.59, 0.022), bevel=0.008, mat=m_shotgun_metal), uv_sg_choke, uv_sg_vent, uv_sg_metal_rust),
        create_cyl("sg_muzzle_glow", 0.038, 0.038, 0.022, 12, (0, 0.62, 0.052), (math.pi / 2, 0, 0), mat=m_cyan_glow),
        # Chunky ribbed tactical pump forend + slim Ospen cyan accents
        map_box_uv(create_box("sg_pump", (0.112, 0.22, 0.076), (0, 0.32, -0.022), bevel=0.010, mat=m_shotgun_grip), uv_sg_pump, uv_sg_pump, uv_sg_metal_rust),
        create_box("sg_pump_trim_l", (0.010, 0.16, 0.012), (-0.058, 0.32, 0.014), bevel=0.002, mat=m_cyan_glow),
        create_box("sg_pump_trim_r", (0.010, 0.16, 0.012), (0.058, 0.32, 0.014), bevel=0.002, mat=m_cyan_glow),
        # Side receiver armor plates (OSPEN stencil on left, RF-12 TAC on right)
        map_box_uv(create_box("sg_side_l", (0.016, 0.24, 0.078), (-0.064, 0.04, 0.02), bevel=0.004, mat=m_shotgun_metal), uv_sg_recv_ospen, uv_sg_metal_rust, uv_sg_metal_rust),
        map_box_uv(create_box("sg_side_r", (0.016, 0.24, 0.078), (0.064, 0.04, 0.02), bevel=0.004, mat=m_shotgun_metal), uv_sg_recv_rf12, uv_sg_metal_rust, uv_sg_metal_rust),
        # Iron ghost-ring sight + cyan front bead
        map_box_uv(create_box("sg_sight_r", (0.048, 0.032, 0.036), (0, -0.04, 0.114), bevel=0.004, mat=m_shotgun_metal), uv_sg_metal_rust, uv_sg_metal_rust, uv_sg_metal_rust),
        create_box("sg_sight_f", (0.020, 0.028, 0.032), (0, 0.56, 0.112), bevel=0.003, mat=m_cyan_glow),
        # Pistol grip + trigger guard
        map_box_uv(create_box("sg_grip", (0.058, 0.088, 0.155), (0, -0.10, -0.098), (0.28, 0, 0), bevel=0.009, mat=m_shotgun_grip), uv_sg_grip, uv_sg_metal_rust, uv_sg_grip),
        map_box_uv(create_box("sg_tguard", (0.026, 0.095, 0.014), (0, -0.02, -0.075), bevel=0.003, mat=m_shotgun_metal), uv_sg_metal_rust, uv_sg_metal_rust, uv_sg_metal_rust),
    ]
    # 4 Brass-capped red 12-gauge shells mounted forward on the side saddle so OSPEN remains legible
    for i in range(4):
        sy = 0.015 + i * 0.036
        sg_parts.append(
            map_cyl_uv(create_cyl(f"sg_shell_{i}", 0.014, 0.014, 0.058, 10, (-0.078, sy, 0.02), (0, 0, 0), mat=m_shotgun_barrel), uv_sg_shell_red, uv_sg_cap, axial_u=False)
        )

    w4 = join_parts(sg_parts, "Weapon_Shotgun", ground_min_z=False)
    w4.location = (4.5, 0, 0)

    # =========================================================================
    # 5. LANZAGRANADAS (Wuschelkopf GL-98 6-Chamber Rotary Drum Grenade Launcher)
    #    Built as parent Weapon_Grenade + child Grenade_Drum for live 60° index spin!
    #    UV-mapped to assets/textures/weapon_grenade_sheet.jpg
    # =========================================================================
    uv_gl_recv_gl98 = (0.008, 0.012, 0.394, 0.200)  # Weathered riveted steel w/ GL-98 stencil
    uv_gl_hazard_p = (0.008, 0.236, 0.394, 0.492)   # Bold yellow-black hazard-striped bridge plate
    uv_gl_hazard_t = (0.210, 0.242, 0.392, 0.335)   # Pure yellow-black hazard stripe band
    uv_gl_caution = (0.008, 0.506, 0.394, 0.742)    # CAUTION / HIGH EXPLOSIVE receiver plate
    uv_gl_orange_p = (0.008, 0.758, 0.196, 0.858)   # Chipped hazard-orange industrial armor plate
    uv_gl_vent_p = (0.204, 0.762, 0.314, 0.848)     # Slotted steel vent plate
    uv_gl_dark_p = (0.804, 0.812, 0.992, 0.990)     # Weathered dark olive-grey steel plate
    uv_gl_ord6 = (0.804, 0.508, 0.974, 0.692)       # TERRAN ORD / ORD-6 weathered ordnance plate
    uv_gl_barrel = (0.602, 0.018, 0.796, 0.118)     # Perforated heat-shield 40mm barrel shroud
    uv_gl_muzzle = (0.802, 0.012, 0.994, 0.118)     # Scorched orange perforated + slotted muzzle brake
    uv_gl_tube = (0.602, 0.128, 0.796, 0.222)       # Dark weathered steel cylinder tube
    uv_gl_drum = (0.602, 0.238, 0.798, 0.488)       # Riveted fluted 6-chamber steel rotary drum
    uv_gl_drum_ring = (0.404, 0.044, 0.596, 0.126)  # Orange-banded heavy steel locking ring
    uv_gl_grip = (0.406, 0.606, 0.448, 0.736)       # Ribbed vertical tactical grip
    uv_gl_diamond = (0.405, 0.842, 0.460, 0.985)    # Diamond-plate tactical grip surface
    uv_gl_cap = (0.500, 0.506, 0.540, 0.585)        # Round mechanical steel cap

    gl_body_parts = [
        # Heavy receiver frame, reinforced shoulder stock & hazard-striped top bridge
        map_box_uv(create_box("gl_frame", (0.145, 0.34, 0.135), (0, -0.02, 0.025), bevel=0.014, mat=m_grenade_metal), uv_gl_caution, uv_gl_hazard_p, uv_gl_dark_p),
        map_box_uv(create_box("gl_stock", (0.105, 0.20, 0.115), (0, -0.24, 0.0), (-0.08, 0, 0), bevel=0.012, mat=m_grenade_grip), uv_gl_dark_p, uv_gl_vent_p, uv_gl_dark_p),
        map_box_uv(create_box("gl_top_bridge", (0.095, 0.44, 0.038), (0, 0.16, 0.132), bevel=0.008, mat=m_grenade_metal), uv_gl_hazard_t, uv_gl_hazard_p, uv_gl_dark_p),
        # Wide stubby 40mm perforated heat-shield barrel + heavy scorched muzzle collar
        map_cyl_uv(create_cyl("gl_barrel", 0.056, 0.054, 0.34, 14, (0, 0.38, 0.052), (math.pi / 2, 0, 0), mat=m_grenade_barrel), uv_gl_barrel, uv_gl_cap),
        map_cyl_uv(create_cyl("gl_muzzle_collar", 0.072, 0.068, 0.075, 14, (0, 0.52, 0.052), (math.pi / 2, 0, 0), mat=m_grenade_barrel), uv_gl_muzzle, uv_gl_cap),
        create_cyl("gl_muzzle_glow", 0.048, 0.048, 0.020, 12, (0, 0.55, 0.052), (math.pi / 2, 0, 0), mat=m_amber_glow),
        # Side armor shields (GL-98 on left FPS-facing side, TERRAN ORD-6 on right) + slim amber strips
        map_box_uv(create_box("gl_shield_l", (0.022, 0.24, 0.088), (-0.092, 0.15, 0.06), bevel=0.005, mat=m_grenade_metal), uv_gl_recv_gl98, uv_gl_orange_p, uv_gl_dark_p),
        map_box_uv(create_box("gl_shield_r", (0.022, 0.24, 0.088), (0.092, 0.15, 0.06), bevel=0.005, mat=m_grenade_metal), uv_gl_ord6, uv_gl_orange_p, uv_gl_dark_p),
        create_box("gl_glow_l", (0.010, 0.14, 0.012), (-0.104, 0.15, 0.104), bevel=0.002, mat=m_amber_glow),
        create_box("gl_glow_r", (0.010, 0.14, 0.012), (0.104, 0.15, 0.104), bevel=0.002, mat=m_amber_glow),
        # Leaf ladder range sight
        map_box_uv(create_box("gl_sight_l", (0.012, 0.045, 0.068), (-0.032, 0.24, 0.178), bevel=0.002, mat=m_grenade_barrel), uv_gl_vent_p, uv_gl_dark_p, uv_gl_dark_p),
        map_box_uv(create_box("gl_sight_r", (0.012, 0.045, 0.068), (0.032, 0.24, 0.178), bevel=0.002, mat=m_grenade_barrel), uv_gl_vent_p, uv_gl_dark_p, uv_gl_dark_p),
        create_box("gl_sight_bar", (0.068, 0.018, 0.012), (0, 0.24, 0.192), bevel=0.002, mat=m_amber_glow),
        # Rear pistol grip + forward vertical diamond-plate grip
        map_box_uv(create_box("gl_grip", (0.062, 0.088, 0.155), (0, -0.07, -0.105), (0.25, 0, 0), bevel=0.009, mat=m_grenade_grip), uv_gl_grip, uv_gl_dark_p, uv_gl_diamond),
        map_box_uv(create_box("gl_fgrip", (0.052, 0.066, 0.13), (0, 0.34, -0.082), (-0.12, 0, 0), bevel=0.008, mat=m_grenade_grip), uv_gl_diamond, uv_gl_dark_p, uv_gl_grip),
    ]
    w5 = join_parts(gl_body_parts, "Weapon_Grenade", ground_min_z=False)
    w5.location = (6.0, 0, 0)

    # Articulated 6-chamber revolving grenade drum pivoted at drum axis (local 0, 0.15, 0.018)
    gl_drum_parts = [
        map_cyl_uv(create_cyl("gl_drum_core", 0.108, 0.108, 0.18, 16, (0, 0, 0), (math.pi / 2, 0, 0), mat=m_grenade_metal), uv_gl_drum, uv_gl_cap),
        map_cyl_uv(create_cyl("gl_drum_ring_f", 0.114, 0.114, 0.026, 16, (0, 0.08, 0), (math.pi / 2, 0, 0), mat=m_grenade_barrel), uv_gl_drum_ring, uv_gl_cap),
        map_cyl_uv(create_cyl("gl_drum_ring_b", 0.114, 0.114, 0.026, 16, (0, -0.08, 0), (math.pi / 2, 0, 0), mat=m_grenade_barrel), uv_gl_drum_ring, uv_gl_cap),
    ]
    for i in range(6):
        ang = i * (math.pi / 3.0)
        cx = math.cos(ang) * 0.074
        cz = math.sin(ang) * 0.074
        gl_drum_parts.append(
            map_cyl_uv(create_cyl(f"gl_ch_{i}", 0.032, 0.032, 0.19, 10, (cx, 0, cz), (math.pi / 2, 0, 0), mat=m_grenade_barrel), uv_gl_tube, uv_gl_cap)
        )
    w5_drum = join_parts(gl_drum_parts, "Grenade_Drum", ground_min_z=False)
    w5_drum.parent = w5
    w5_drum.location = (0, 0.15, 0.018)

    # =========================================================================
    # 6. CHAINGUN (Wuschelkopf Heavy 6-Barrel Rotary Gatling Autocannon)
    #    Built as parent Weapon_Chaingun + child Chaingun_Barrels for live spin!
    #    UV-mapped to assets/textures/weapon_chaingun_sheet.jpg
    # =========================================================================
    uv_cg_rotary = (0.008, 0.508, 0.242, 0.742)   # HEAVY ROTARY / DANGER: ROTATING BARRELS
    uv_cg_feed = (0.506, 0.506, 0.744, 0.744)     # FEED SYSTEM / ROTATING UNITS
    uv_cg_shroud = (0.506, 0.258, 0.742, 0.372)   # Vented heavy top shroud
    uv_cg_hazard1 = (0.756, 0.008, 0.992, 0.168)  # Yellow-black hazard stripes (top-right)
    uv_cg_hazard2 = (0.008, 0.758, 0.242, 0.992)  # Yellow-black hazard stripes (bottom-left)
    uv_cg_danger = (0.756, 0.358, 0.992, 0.492)   # Dark steel panel w/ DANGER: ROTATING BARRELS
    uv_cg_frame = (0.506, 0.382, 0.742, 0.492)    # Dark industrial linkage frame
    uv_cg_grip = (0.506, 0.122, 0.738, 0.242)     # Dark weathered grip/handle steel
    uv_cg_belt = (0.346, 0.722, 0.376, 0.870)     # Linked metallic ammo belt
    uv_cg_heatblue = (0.130, 0.248, 0.238, 0.348) # Iridescent heat-blued barrel steel
    uv_cg_steel_c = (0.130, 0.378, 0.238, 0.484)  # Worn steel cylinder hub
    uv_cg_perf = (0.012, 0.015, 0.064, 0.095)     # Perforated heat-blued muzzle shroud
    uv_cg_cap = (0.296, 0.128, 0.348, 0.222)      # Rotary motor end cap

    cg_body_parts = [
        # Heavy motorized housing & side ammo drum
        map_box_uv(create_box("cg_housing", (0.165, 0.38, 0.165), (0, -0.02, 0.02), bevel=0.016, mat=m_chaingun_metal), uv_cg_rotary, uv_cg_feed, uv_cg_danger),
        map_box_uv(create_box("cg_top_shroud", (0.142, 0.34, 0.056), (0, 0.04, 0.118), bevel=0.010, mat=m_chaingun_metal), uv_cg_shroud, uv_cg_shroud, uv_cg_frame),
        map_box_uv(create_box("cg_armor_l", (0.028, 0.28, 0.115), (-0.095, 0.0, 0.025), bevel=0.006, mat=m_chaingun_metal), uv_cg_hazard1, uv_cg_danger, uv_cg_danger),
        map_box_uv(create_box("cg_armor_r", (0.028, 0.28, 0.115), (0.095, 0.0, 0.025), bevel=0.006, mat=m_chaingun_metal), uv_cg_hazard1, uv_cg_danger, uv_cg_danger),
        # Underslung massive ammo box drum + visible metallic ammo belt feed
        map_box_uv(create_box("cg_ammo_box", (0.155, 0.18, 0.145), (-0.03, 0.02, -0.125), bevel=0.012, mat=m_chaingun_metal), uv_cg_feed, uv_cg_danger, uv_cg_feed),
        map_box_uv(create_box("cg_ammo_stripe", (0.162, 0.12, 0.028), (-0.03, 0.02, -0.125), bevel=0.004, mat=m_chaingun_metal), uv_cg_hazard2, uv_cg_hazard2, uv_cg_hazard2),
        map_box_uv(create_box("cg_ammo_belt", (0.026, 0.068, 0.135), (-0.105, 0.04, -0.055), (0.0, 0.22, 0.0), bevel=0.004, mat=m_chaingun_metal), uv_cg_belt, uv_cg_belt, uv_cg_belt),
        # Top heavy chainsaw-style carry handle
        map_box_uv(create_box("cg_handle_f", (0.024, 0.032, 0.095), (0, 0.16, 0.175), bevel=0.004, mat=m_chaingun_metal), uv_cg_frame, uv_cg_frame, uv_cg_frame),
        map_box_uv(create_box("cg_handle_b", (0.024, 0.032, 0.095), (0, -0.10, 0.175), bevel=0.004, mat=m_chaingun_metal), uv_cg_frame, uv_cg_frame, uv_cg_frame),
        map_box_uv(create_box("cg_handle_bar", (0.135, 0.036, 0.028), (0, 0.03, 0.215), bevel=0.006, mat=m_chaingun_grip), uv_cg_grip, uv_cg_grip, uv_cg_grip),
        # Rear motor vents & slim thermal indicator strips (tucked above hazard panel)
        map_cyl_uv(create_cyl("cg_motor_back", 0.072, 0.068, 0.10, 12, (0, -0.23, 0.02), (math.pi / 2, 0, 0), mat=m_chaingun_metal), uv_cg_steel_c, uv_cg_cap),
        create_box("cg_glow_l", (0.010, 0.15, 0.012), (-0.094, 0.04, 0.094), bevel=0.002, mat=m_amber_glow),
        create_box("cg_glow_r", (0.010, 0.15, 0.012), (0.094, 0.04, 0.094), bevel=0.002, mat=m_amber_glow),
        # Rear pistol grip
        map_box_uv(create_box("cg_grip", (0.064, 0.09, 0.15), (0, -0.14, -0.10), (0.24, 0, 0), bevel=0.009, mat=m_chaingun_grip), uv_cg_grip, uv_cg_grip, uv_cg_grip),
    ]
    w6 = join_parts(cg_body_parts, "Weapon_Chaingun", ground_min_z=False)
    w6.location = (7.5, 0, 0)

    # Rotating 6-barrel cluster pivoted at barrel axis (local 0, 0.17, 0.02)
    cg_barrels = [
        map_cyl_uv(create_cyl("cgb_hub", 0.032, 0.032, 0.56, 10, (0, 0.28, 0), (math.pi / 2, 0, 0), mat=m_chaingun_barrel), uv_cg_steel_c, uv_cg_cap),
        map_cyl_uv(create_cyl("cgb_clamp1", 0.076, 0.076, 0.032, 14, (0, 0.18, 0), (math.pi / 2, 0, 0), mat=m_chaingun_metal), uv_cg_hazard1, uv_cg_cap),
        map_cyl_uv(create_cyl("cgb_clamp2", 0.076, 0.076, 0.032, 14, (0, 0.42, 0), (math.pi / 2, 0, 0), mat=m_chaingun_barrel), uv_cg_perf, uv_cg_cap),
        map_cyl_uv(create_cyl("cgb_clamp3", 0.078, 0.078, 0.034, 14, (0, 0.54, 0), (math.pi / 2, 0, 0), mat=m_chaingun_barrel), uv_cg_perf, uv_cg_cap),
    ]
    for i in range(6):
        ang = i * (math.pi / 3.0)
        bx = math.cos(ang) * 0.052
        bz = math.sin(ang) * 0.052
        cg_barrels.append(
            map_cyl_uv(create_cyl(f"cgb_bar_{i}", 0.016, 0.015, 0.58, 10, (bx, 0.29, bz), (math.pi / 2, 0, 0), mat=m_chaingun_barrel), uv_cg_heatblue, uv_cg_cap)
        )
    w6_barrels = join_parts(cg_barrels, "Chaingun_Barrels", ground_min_z=False)
    w6_barrels.parent = w6
    w6_barrels.location = (0, 0.17, 0.02)

    export_glb("weapons.glb")


def build_enemies():
    clear_scene()
    m_armor = make_mat("EnArmor", (0.18, 0.20, 0.25), metallic=0.78, roughness=0.38)
    m_steel = make_mat("EnSteel", (0.32, 0.35, 0.40), metallic=0.72, roughness=0.42)
    m_chitin = make_mat("EnChitin", (0.24, 0.14, 0.18), metallic=0.25, roughness=0.55)
    m_red_glow = make_mat("EnRedGlow", (1.0, 0.15, 0.12), metallic=0.1, roughness=0.2, emission=(1.0, 0.16, 0.10), emission_strength=2.5)
    m_cyan_glow = make_mat("EnCyanGlow", (0.1, 0.88, 1.0), metallic=0.1, roughness=0.2, emission=(0.1, 0.9, 1.0), emission_strength=2.2)
    m_orange_glow = make_mat("EnOrangeGlow", (1.0, 0.48, 0.08), metallic=0.1, roughness=0.2, emission=(1.0, 0.45, 0.05), emission_strength=2.4)

    # Dedicated turret texture materials (white base so SRGBColorSpace swatches render true-to-sheet)
    m_t_steel = make_mat("TurretMatSteel", (1.0, 1.0, 1.0), metallic=0.74, roughness=0.40)
    m_t_rust = make_mat("TurretMatRust", (1.0, 1.0, 1.0), metallic=0.36, roughness=0.74)
    m_t_hazard = make_mat("TurretMatHazard", (1.0, 1.0, 1.0), metallic=0.28, roughness=0.48)
    m_t_sensor = make_mat("TurretMatSensor", (1.0, 1.0, 1.0), metallic=0.22, roughness=0.18, emission=(1.0, 0.46, 0.10), emission_strength=1.75)
    m_t_welds = make_mat("TurretMatWelds", (1.0, 1.0, 1.0), metallic=0.64, roughness=0.48)
    m_t_grime = make_mat("TurretMatGrime", (1.0, 1.0, 1.0), metallic=0.48, roughness=0.64)

    uv_full = (0.0, 0.0, 1.0, 1.0)
    uv_2x1 = (0.0, 0.0, 2.0, 1.0)
    uv_3x1 = (0.0, 0.0, 3.0, 1.0)
    uv_4x1 = (0.0, 0.0, 4.0, 1.0)

    # 1. Torreta Automática Estándar RF-04 (Cylindrical Base + Rotational Turret Block)
    base_parts = [
        # Grounded foundation plate
        map_cyl_uv(create_cyl("t_foot_plate", 0.72, 0.68, 0.12, 16, (0, 0, 0.06), mat=m_t_grime), uv_3x1, uv_full, axial_u=False),
        # Lower hazard stripe band around cylindrical base
        map_cyl_uv(create_cyl("t_hazard_band", 0.62, 0.62, 0.13, 16, (0, 0, 0.18), mat=m_t_hazard), uv_4x1, uv_full, axial_u=False),
        # Main cylindrical base drum (grimy rusted military steel)
        map_cyl_uv(create_cyl("t_drum", 0.59, 0.56, 0.42, 16, (0, 0, 0.45), mat=m_t_grime), uv_3x1, uv_full, axial_u=False),
        # Upper riveted collar ring
        map_cyl_uv(create_cyl("t_collar", 0.61, 0.58, 0.08, 16, (0, 0, 0.69), mat=m_t_steel), uv_3x1, uv_full, axial_u=False),
        # Rotational swivel neck
        map_cyl_uv(create_cyl("t_neck", 0.42, 0.38, 0.18, 14, (0, 0, 0.81), mat=m_t_welds), uv_2x1, uv_full, axial_u=False),
    ]
    # 4 bolted anchor feet / hydraulic clamps around cylindrical base
    for i in range(4):
        ang = math.radians(45 + i * 90)
        cx, cy = math.cos(ang), math.sin(ang)
        base_parts.extend([
            map_box_uv(create_box(f"t_clamp_pad_{i}", (0.24, 0.28, 0.10), (cx * 0.70, cy * 0.70, 0.05), (0, 0, ang), bevel=0.015, mat=m_t_rust), uv_full),
            map_box_uv(create_box(f"t_clamp_arm_{i}", (0.20, 0.16, 0.30), (cx * 0.61, cy * 0.61, 0.22), (0, 0.32, ang), bevel=0.015, mat=m_t_welds), uv_full),
        ])
    t_base = join_parts(base_parts, "Enemy_Turret_Base", ground_min_z=True)
    t_base.location = (0, 0, 0)

    # Standard RF-04 Rotational Turret Block (local origin at swivel pivot, facing +Y in Blender -> -Z in Three.js)
    head_parts = [
        # Swivel base cradle
        map_box_uv(create_box("th_cradle", (0.58, 0.62, 0.14), (0, -0.02, -0.22), bevel=0.02, mat=m_t_grime), uv_full),
        # Main armored turret block
        map_box_uv(create_box("th_core", (0.74, 0.82, 0.50), (0, -0.02, 0.06), bevel=0.05, mat=m_t_steel), uv_full),
        # Welded top armor deck
        map_box_uv(create_box("th_top_plate", (0.64, 0.68, 0.10), (0, -0.04, 0.34), bevel=0.025, mat=m_t_welds), uv_full),
        # Rear rusted counterweight housing
        map_box_uv(create_box("th_rear", (0.68, 0.22, 0.40), (0, -0.46, 0.05), bevel=0.03, mat=m_t_rust), uv_full),
        # Heavy side weapon sponsons (left & right)
        map_box_uv(create_box("th_pod_l", (0.24, 0.68, 0.42), (-0.46, -0.02, 0.04), bevel=0.035, mat=m_t_welds), uv_full),
        map_box_uv(create_box("th_pod_r", (0.24, 0.68, 0.42), (0.46, -0.02, 0.04), bevel=0.035, mat=m_t_welds), uv_full),
        # Angled hazard stripe cheek armor accents (matching RF-04 reference)
        map_box_uv(create_box("th_haz_l", (0.16, 0.42, 0.34), (-0.34, 0.22, 0.12), (-0.36, 0, 0), bevel=0.02, mat=m_t_hazard), uv_full),
        map_box_uv(create_box("th_haz_r", (0.16, 0.42, 0.34), (0.34, 0.22, 0.12), (-0.36, 0, 0), bevel=0.02, mat=m_t_hazard), uv_full),
        # Recessed optical sensor housing + 1:1 mapped glowing optical sensor face
        map_box_uv(create_box("th_sensor_box", (0.42, 0.16, 0.40), (0, 0.38, 0.06), bevel=0.025, mat=m_t_steel), uv_full),
        map_box_uv(create_box("th_sensor_lens", (0.34, 0.05, 0.34), (0, 0.46, 0.06), bevel=0.008, mat=m_t_sensor), uv_full, uv_full, uv_full),
        # Top amber warning beacon
        map_cyl_uv(create_cyl("th_beacon_base", 0.09, 0.08, 0.05, 10, (0, -0.10, 0.41), mat=m_t_grime), uv_full, uv_full, axial_u=False),
        map_cyl_uv(create_cyl("th_beacon_glow", 0.065, 0.05, 0.09, 10, (0, -0.10, 0.47), mat=m_orange_glow), uv_full, uv_full, axial_u=False),
    ]
    # Twin cannons (left & right)
    for side, sx in [("l", -1), ("r", 1)]:
        head_parts.extend([
            map_cyl_uv(create_cyl(f"th_breech_{side}", 0.11, 0.10, 0.24, 12, (sx * 0.47, 0.38, 0.02), (math.pi / 2, 0, 0), mat=m_t_grime), uv_full, uv_full, axial_u=True),
            map_cyl_uv(create_cyl(f"th_jacket_{side}", 0.085, 0.080, 0.22, 12, (sx * 0.47, 0.56, 0.02), (math.pi / 2, 0, 0), mat=m_t_welds), uv_full, uv_full, axial_u=True),
            map_cyl_uv(create_cyl(f"th_bar_{side}", 0.056, 0.052, 0.62, 12, (sx * 0.47, 0.86, 0.02), (math.pi / 2, 0, 0), mat=m_t_steel), uv_2x1, uv_full, axial_u=True),
            map_cyl_uv(create_cyl(f"th_muzzle_{side}", 0.072, 0.070, 0.13, 12, (sx * 0.47, 1.15, 0.02), (math.pi / 2, 0, 0), mat=m_t_rust), uv_full, uv_full, axial_u=True),
        ])
    t_head = join_parts(head_parts, "Enemy_Turret_Head", ground_min_z=False)
    t_head.location = (0, 0, 1.05)

    # 1b. Advanced Heavy Turret Base (Double-Armored RF-04 Heavy Base)
    heavy_base_parts = [
        map_cyl_uv(create_cyl("thb_skirt", 0.84, 0.78, 0.14, 16, (0, 0, 0.07), mat=m_t_rust), uv_4x1, uv_full, axial_u=False),
        map_cyl_uv(create_cyl("thb_drum", 0.71, 0.68, 0.38, 16, (0, 0, 0.33), mat=m_t_welds), uv_4x1, uv_full, axial_u=False),
        # Upper hazard stripe collar right below rotational turret block
        map_cyl_uv(create_cyl("thb_hazard", 0.69, 0.69, 0.14, 16, (0, 0, 0.58), mat=m_t_hazard), uv_4x1, uv_full, axial_u=False),
        map_cyl_uv(create_cyl("thb_ring", 0.66, 0.62, 0.09, 16, (0, 0, 0.69), mat=m_t_steel), uv_3x1, uv_full, axial_u=False),
        map_cyl_uv(create_cyl("thb_neck", 0.48, 0.44, 0.16, 14, (0, 0, 0.81), mat=m_t_grime), uv_2x1, uv_full, axial_u=False),
    ]
    for i in range(4):
        ang = math.radians(45 + i * 90)
        cx, cy = math.cos(ang), math.sin(ang)
        heavy_base_parts.extend([
            map_box_uv(create_box(f"thb_pad_{i}", (0.30, 0.34, 0.12), (cx * 0.80, cy * 0.80, 0.06), (0, 0, ang), bevel=0.02, mat=m_t_rust), uv_full),
            map_box_uv(create_box(f"thb_strut_{i}", (0.24, 0.20, 0.38), (cx * 0.68, cy * 0.68, 0.26), (0, 0.36, ang), bevel=0.02, mat=m_t_welds), uv_full),
            map_box_uv(create_box(f"thb_plate_{i}", (0.22, 0.14, 0.30), (cx * 0.70, cy * 0.70, 0.34), (0, 0, ang + math.pi / 4), bevel=0.015, mat=m_t_steel), uv_full),
        ])
    t_heavy_base = join_parts(heavy_base_parts, "Enemy_Turret_Heavy_Base", ground_min_z=True)
    t_heavy_base.location = (0, 2.5, 0)

    # Dedicated Ejecutor Flotante (Unit EF-04) texture materials (white base so SRGB swatches render true-to-sheet)
    m_e_steel = make_mat("EnforcerMatSteel", (1.0, 1.0, 1.0), metallic=0.78, roughness=0.36)
    m_e_rust = make_mat("EnforcerMatRust", (1.0, 1.0, 1.0), metallic=0.36, roughness=0.72)
    m_e_hazard = make_mat("EnforcerMatHazard", (1.0, 1.0, 1.0), metallic=0.28, roughness=0.46)
    m_e_visor = make_mat("EnforcerMatVisor", (1.0, 1.0, 1.0), metallic=0.20, roughness=0.16, emission=(1.0, 0.24, 0.10), emission_strength=2.1)
    m_e_rings = make_mat("EnforcerMatRings", (1.0, 1.0, 1.0), metallic=0.18, roughness=0.16, emission=(1.0, 0.44, 0.08), emission_strength=2.4)
    m_e_armor = make_mat("EnforcerMatArmor", (1.0, 1.0, 1.0), metallic=0.70, roughness=0.42)

    uv_enf_visor_slit = (0.06, 0.08, 0.94, 0.44)
    uv_enf_light_red = (0.08, 0.56, 0.48, 0.94)
    uv_enf_light_amber = (0.54, 0.56, 0.94, 0.94)

    # 2. Ejecutor Flotante (Aerial Combat Drone - Unit EF-04)
    enf_parts = [
        # Central faceted octagonal armored hull
        map_cyl_uv(create_cyl("ef_hull_core", 0.58, 0.54, 0.68, 8, (0, 0, 1.38), (0, 0, math.pi / 8), mat=m_e_armor), uv_3x1, uv_full, axial_u=False),
        map_cyl_uv(create_cyl("ef_hull_top", 0.52, 0.36, 0.22, 8, (0, 0, 1.80), (0, 0, math.pi / 8), mat=m_e_steel), uv_2x1, uv_full, axial_u=False),
        map_cyl_uv(create_cyl("ef_hull_bot", 0.38, 0.54, 0.22, 8, (0, 0, 0.96), (0, 0, math.pi / 8), mat=m_e_rust), uv_2x1, uv_full, axial_u=False),
        # Armored front brow & face cowl
        map_box_uv(create_box("ef_face_plate", (0.56, 0.24, 0.46), (0, 0.48, 1.38), bevel=0.04, mat=m_e_armor), uv_full),
        map_box_uv(create_box("ef_chin_guard", (0.34, 0.22, 0.26), (0, 0.46, 1.04), (0.24, 0, 0), bevel=0.03, mat=m_e_steel), uv_full),
        map_box_uv(create_box("ef_top_crest", (0.44, 0.44, 0.14), (0, 0.04, 1.92), bevel=0.025, mat=m_e_steel), uv_full),
        # Rear rusted reactor pack
        map_box_uv(create_box("ef_rear_pack", (0.58, 0.30, 0.52), (0, -0.50, 1.38), bevel=0.04, mat=m_e_rust), uv_full),
        # Front glowing red visor slit (mapped to top visor band of enforcer_visor.jpg)
        map_box_uv(create_box("ef_visor_frame", (0.44, 0.08, 0.18), (0, 0.59, 1.42), bevel=0.015, mat=m_e_steel), uv_full),
        map_box_uv(create_box("ef_visor_glow", (0.38, 0.05, 0.12), (0, 0.62, 1.42), bevel=0.008, mat=m_e_visor), uv_enf_visor_slit, uv_enf_visor_slit, uv_enf_visor_slit),
        # Upper cheek warning beacons (amber left, red right)
        map_box_uv(create_box("ef_light_l", (0.13, 0.06, 0.11), (-0.34, 0.44, 1.66), (-0.25, -0.28, -0.35), bevel=0.01, mat=m_e_visor), uv_enf_light_amber, uv_enf_light_amber, uv_enf_light_amber),
        map_box_uv(create_box("ef_light_r", (0.13, 0.06, 0.11), (0.34, 0.44, 1.66), (-0.25, 0.28, 0.35), bevel=0.01, mat=m_e_visor), uv_enf_light_red, uv_enf_light_red, uv_enf_light_red),
        # Front lower hazard-stripe cheek plates
        map_box_uv(create_box("ef_haz_l", (0.28, 0.20, 0.30), (-0.34, 0.38, 1.14), (0.18, 0, -0.45), bevel=0.02, mat=m_e_hazard), uv_full),
        map_box_uv(create_box("ef_haz_r", (0.28, 0.20, 0.30), (0.34, 0.38, 1.14), (0.18, 0, 0.45), bevel=0.02, mat=m_e_hazard), uv_full),
        # Dorsal twin intake pods
        map_box_uv(create_box("ef_vent_l", (0.16, 0.30, 0.14), (-0.34, -0.10, 1.84), (0, -0.32, 0), bevel=0.02, mat=m_e_rust), uv_full),
        map_box_uv(create_box("ef_vent_r", (0.16, 0.30, 0.14), (0.34, -0.10, 1.84), (0, 0.32, 0), bevel=0.02, mat=m_e_rust), uv_full),
        # Suspended articulated gimbal mount under hull
        map_box_uv(create_box("ef_gimbal_top", (0.28, 0.28, 0.16), (0, 0.04, 0.80), bevel=0.02, mat=m_e_steel), uv_full),
        map_cyl_uv(create_cyl("ef_gimbal_strut_l", 0.045, 0.045, 0.32, 8, (-0.12, 0.02, 0.62), (0.15, 0, 0), mat=m_e_rust), uv_full, uv_full, axial_u=True),
        map_cyl_uv(create_cyl("ef_gimbal_strut_r", 0.045, 0.045, 0.32, 8, (0.12, 0.02, 0.62), (0.15, 0, 0), mat=m_e_rust), uv_full, uv_full, axial_u=True),
        # Underslung rotary minigun receiver, hazard breech & ammo drum
        map_box_uv(create_box("ef_gun_body", (0.26, 0.44, 0.24), (0, 0.08, 0.42), bevel=0.025, mat=m_e_armor), uv_full),
        map_box_uv(create_box("ef_gun_haz", (0.28, 0.24, 0.20), (0, 0.34, 0.42), bevel=0.02, mat=m_e_hazard), uv_full),
        map_cyl_uv(create_cyl("ef_ammo_drum", 0.15, 0.15, 0.22, 12, (-0.16, -0.06, 0.30), (0, math.pi / 2, 0), mat=m_e_rust), uv_2x1, uv_full, axial_u=False),
        # Rotary gatling barrel hub & muzzle clamp
        map_cyl_uv(create_cyl("ef_gun_hub", 0.06, 0.06, 0.62, 10, (0, 0.72, 0.42), (math.pi / 2, 0, 0), mat=m_e_steel), uv_2x1, uv_full, axial_u=True),
        map_cyl_uv(create_cyl("ef_gun_clamp1", 0.115, 0.115, 0.06, 12, (0, 0.68, 0.42), (math.pi / 2, 0, 0), mat=m_e_rust), uv_2x1, uv_full, axial_u=False),
        map_cyl_uv(create_cyl("ef_gun_clamp2", 0.12, 0.12, 0.08, 12, (0, 0.96, 0.42), (math.pi / 2, 0, 0), mat=m_e_steel), uv_2x1, uv_full, axial_u=False),
    ]
    # 6 rotary minigun barrels
    for bi in range(6):
        ang = bi * (math.pi / 3.0)
        bx = math.cos(ang) * 0.072
        bz = 0.42 + math.sin(ang) * 0.072
        enf_parts.append(
            map_cyl_uv(create_cyl(f"ef_bar_{bi}", 0.022, 0.020, 0.64, 8, (bx, 0.74, bz), (math.pi / 2, 0, 0), mat=m_e_steel), uv_2x1, uv_full, axial_u=True)
        )
    # Twin lateral cylindrical thruster pods with hazard bands & glowing orange energy rings
    for side, sx in [("l", -1), ("r", 1)]:
        enf_parts.extend([
            # Heavy side mounting arm / hub
            map_cyl_uv(create_cyl(f"ef_arm_{side}", 0.18, 0.16, 0.30, 12, (sx * 0.64, 0.0, 1.38), (0, math.pi / 2, 0), mat=m_e_steel), uv_2x1, uv_full, axial_u=False),
            # Main lateral thruster nacelle
            map_cyl_uv(create_cyl(f"ef_pod_{side}", 0.25, 0.27, 0.72, 14, (sx * 0.88, -0.02, 1.36), (math.pi / 2, 0, 0), mat=m_e_armor), uv_2x1, uv_full, axial_u=False),
            # Top thruster cowling fin
            map_box_uv(create_box(f"ef_pod_top_{side}", (0.20, 0.42, 0.16), (sx * 0.88, -0.04, 1.64), bevel=0.025, mat=m_e_steel), uv_full),
            # Hazard stripe band around front half of thruster pod
            map_cyl_uv(create_cyl(f"ef_pod_haz_{side}", 0.265, 0.265, 0.22, 14, (sx * 0.88, 0.16, 1.36), (math.pi / 2, 0, 0), mat=m_e_hazard), uv_3x1, uv_full, axial_u=False),
            # Front glowing orange energy ring nozzle (1:1 cap UV maps enforcer_rings.jpg cleanly)
            map_cyl_uv(create_cyl(f"ef_ring_f_{side}", 0.23, 0.23, 0.07, 16, (sx * 0.88, 0.36, 1.36), (math.pi / 2, 0, 0), mat=m_e_rings), uv_full, uv_full, axial_u=False),
            # Central turbine nose cone inside front ring
            map_cyl_uv(create_cyl(f"ef_cone_f_{side}", 0.085, 0.02, 0.16, 10, (sx * 0.88, 0.41, 1.36), (math.pi / 2, 0, 0), mat=m_e_steel), uv_full, uv_full, axial_u=True),
            # Rear glowing thruster exhaust ring
            map_cyl_uv(create_cyl(f"ef_ring_b_{side}", 0.22, 0.20, 0.08, 14, (sx * 0.88, -0.40, 1.36), (math.pi / 2, 0, 0), mat=m_e_rings), uv_full, uv_full, axial_u=False),
            # Ventral angled lift exhaust jet beneath hull
            map_cyl_uv(create_cyl(f"ef_jet_{side}", 0.11, 0.09, 0.24, 10, (sx * 0.34, -0.26, 0.88), (-0.42, sx * 0.32, 0), mat=m_e_rust), uv_full, uv_full, axial_u=False),
            map_cyl_uv(create_cyl(f"ef_jet_ring_{side}", 0.095, 0.095, 0.04, 10, (sx * 0.38, -0.32, 0.78), (-0.42, sx * 0.32, 0), mat=m_e_rings), uv_full, uv_full, axial_u=False),
        ])
    e_enf = join_parts(enf_parts, "Enemy_Enforcer", ground_min_z=True)
    e_enf.location = (3.0, 0, 0)

    # Dedicated Mutante Cibernético (Heavy Biomechanical MAT-01..MAT-05) texture materials
    m_m_steel = make_mat("MutantMatSteel", (1.0, 1.0, 1.0), metallic=0.74, roughness=0.40)
    m_m_hazard = make_mat("MutantMatHazard", (1.0, 1.0, 1.0), metallic=0.28, roughness=0.46)
    m_m_cables = make_mat("MutantMatCables", (1.0, 1.0, 1.0), metallic=0.46, roughness=0.50)
    m_m_visor = make_mat("MutantMatVisor", (1.0, 1.0, 1.0), metallic=0.24, roughness=0.18, emission=(1.0, 0.24, 0.08), emission_strength=2.0)
    m_m_vent = make_mat("MutantMatVent", (1.0, 1.0, 1.0), metallic=0.22, roughness=0.20, emission=(1.0, 0.38, 0.08), emission_strength=2.15)
    m_m_pistons = make_mat("MutantMatPistons", (1.0, 1.0, 1.0), metallic=0.76, roughness=0.34)
    m_bone = make_mat("EnBeastBone", (0.72, 0.68, 0.60), metallic=0.18, roughness=0.42)
    uv_m_visor_slit = (0.14, 0.36, 0.86, 0.56)

    uv_m_strip = (0.0, 0.0, 0.48, 1.0)
    uv_m_strip_wide = (0.0, 0.0, 0.85, 1.0)

    def _build_mutant_parts(prefix, scale=1.0, heavy=False):
        """Build Heavy Biomechanical Mutante Cibernético matching MAT-01..MAT-05 sheet."""
        s = scale
        parts = [
            # Muscular biomechanical cabled torso & hunched abdomen (MAT-03)
            map_box_uv(create_box(f"{prefix}_chest", (0.80 * s, 0.54 * s, 0.58 * s), (0, 0.04 * s, 1.34 * s), (-0.10, 0, 0), bevel=0.08 * s, mat=m_m_cables), uv_m_strip),
            map_cyl_uv(create_cyl(f"{prefix}_abdomen", 0.28 * s, 0.35 * s, 0.46 * s, 12, (0, 0.0, 0.96 * s), (0.06, 0, 0), mat=m_m_cables), uv_m_strip_wide, uv_m_strip, axial_u=False),
            # Armored collar, back reactor ridge & waist belt (MAT-01)
            map_box_uv(create_box(f"{prefix}_collar", (0.68 * s, 0.50 * s, 0.18 * s), (0, -0.02 * s, 1.62 * s), (-0.16, 0, 0), bevel=0.04 * s, mat=m_m_steel), uv_m_strip),
            map_box_uv(create_box(f"{prefix}_back_pack", (0.60 * s, 0.30 * s, 0.54 * s), (0, -0.26 * s, 1.38 * s), bevel=0.05 * s, mat=m_m_steel), uv_m_strip),
            map_box_uv(create_box(f"{prefix}_pelvis", (0.58 * s, 0.38 * s, 0.26 * s), (0, 0.0, 0.78 * s), bevel=0.04 * s, mat=m_m_steel), uv_m_strip),
            # Solid biomechanical shoulder deltoid connectors joining torso to arms/pauldrons
            map_box_uv(create_box(f"{prefix}_shjoint_l", (0.26 * s, 0.32 * s, 0.28 * s), (-0.42 * s, 0.04 * s, 1.44 * s), bevel=0.04 * s, mat=m_m_cables), uv_m_strip),
            map_box_uv(create_box(f"{prefix}_shjoint_r", (0.26 * s, 0.32 * s, 0.28 * s), (0.42 * s, 0.04 * s, 1.44 * s), bevel=0.04 * s, mat=m_m_cables), uv_m_strip),
            # Glowing orange pectoral thermal vent (MAT-04)
            map_box_uv(create_box(f"{prefix}_chest_vent", (0.14 * s, 0.08 * s, 0.18 * s), (-0.18 * s, 0.30 * s, 1.38 * s), (-0.10, 0, -0.20), bevel=0.015 * s, mat=m_m_vent), uv_full, uv_full, uv_full),
            # Muscular cabled neck & armored cybernetic helmet with 1:1 visor face (MAT-01 + MAT-04)
            map_cyl_uv(create_cyl(f"{prefix}_neck", 0.18 * s, 0.16 * s, 0.24 * s, 10, (0, 0.06 * s, 1.68 * s), (-0.16, 0, 0), mat=m_m_cables), uv_m_strip_wide, uv_m_strip, axial_u=False),
            map_box_uv(create_box(f"{prefix}_helmet", (0.34 * s, 0.38 * s, 0.36 * s), (0, 0.12 * s, 1.84 * s), (0.06, 0, 0), bevel=0.06 * s, mat=m_m_steel), uv_m_strip),
            map_box_uv(create_box(f"{prefix}_face_visor", (0.28 * s, 0.06 * s, 0.30 * s), (0, 0.31 * s, 1.83 * s), (0.06, 0, 0), bevel=0.01 * s, mat=m_m_visor), uv_full, uv_full, uv_full),
            # Massive hazard-striped shoulder pauldrons seated flush over shoulder joints (MAT-02 + MAT-01 trim)
            map_box_uv(create_box(f"{prefix}_pauldron_l", (0.38 * s, 0.46 * s, 0.30 * s), (-0.48 * s, 0.04 * s, 1.56 * s), (0, -0.30, 0), bevel=0.06 * s, mat=m_m_hazard), uv_m_strip),
            map_box_uv(create_box(f"{prefix}_pauldron_r", (0.38 * s, 0.46 * s, 0.30 * s), (0.48 * s, 0.04 * s, 1.56 * s), (0, 0.30, 0), bevel=0.06 * s, mat=m_m_hazard), uv_m_strip),
            map_box_uv(create_box(f"{prefix}_ptrim_l", (0.40 * s, 0.48 * s, 0.08 * s), (-0.51 * s, 0.04 * s, 1.44 * s), (0, -0.30, 0), bevel=0.02 * s, mat=m_m_steel), uv_m_strip),
            map_box_uv(create_box(f"{prefix}_ptrim_r", (0.40 * s, 0.48 * s, 0.08 * s), (0.51 * s, 0.04 * s, 1.44 * s), (0, 0.30, 0), bevel=0.02 * s, mat=m_m_steel), uv_m_strip),
            # RIGHT ARM: Muscular upper arm + heavy hydraulic cannon forearm (MAT-03 + MAT-01 + MAT-05 + MAT-04)
            map_cyl_uv(create_cyl(f"{prefix}_rup_arm", 0.15 * s, 0.13 * s, 0.48 * s, 10, (0.49 * s, 0.10 * s, 1.24 * s), (-0.34, -0.10, 0), mat=m_m_cables), uv_m_strip_wide, uv_m_strip, axial_u=True),
            map_box_uv(create_box(f"{prefix}_rcannon_body", (0.28 * s, 0.62 * s, 0.28 * s), (0.53 * s, 0.34 * s, 1.02 * s), (0.05, 0, 0), bevel=0.04 * s, mat=m_m_steel), uv_m_strip),
            map_cyl_uv(create_cyl(f"{prefix}_rcannon_pist", 0.065 * s, 0.065 * s, 0.48 * s, 10, (0.65 * s, 0.28 * s, 1.06 * s), (math.pi / 2 + 0.05, 0, 0), mat=m_m_pistons), uv_full, uv_full, axial_u=True),
            map_box_uv(create_box(f"{prefix}_rcannon_vent", (0.06 * s, 0.20 * s, 0.12 * s), (0.67 * s, 0.40 * s, 1.04 * s), bevel=0.01 * s, mat=m_m_vent), uv_full, uv_full, uv_full),
            map_cyl_uv(create_cyl(f"{prefix}_rcannon_drum", 0.12 * s, 0.12 * s, 0.18 * s, 10, (0.53 * s, 0.32 * s, 0.82 * s), (0, math.pi / 2, 0), mat=m_m_pistons), uv_full, uv_full, axial_u=False),
            map_cyl_uv(create_cyl(f"{prefix}_rcannon_bar", 0.078 * s, 0.068 * s, 0.54 * s, 10, (0.53 * s, 0.82 * s, 1.00 * s), (math.pi / 2 + 0.05, 0, 0), mat=m_m_steel), uv_m_strip_wide, uv_m_strip, axial_u=True),
            # LEFT ARM: Muscular upper arm + heavy hydraulic pincer-claw gauntlet (MAT-03 + MAT-05 + MAT-01)
            map_cyl_uv(create_cyl(f"{prefix}_lup_arm", 0.15 * s, 0.13 * s, 0.48 * s, 10, (-0.49 * s, 0.10 * s, 1.24 * s), (-0.34, 0.10, 0), mat=m_m_cables), uv_m_strip_wide, uv_m_strip, axial_u=True),
            map_box_uv(create_box(f"{prefix}_lgauntlet", (0.26 * s, 0.46 * s, 0.24 * s), (-0.52 * s, 0.34 * s, 1.02 * s), (-0.12, 0, 0), bevel=0.04 * s, mat=m_m_pistons), uv_full),
            map_cyl_uv(create_cyl(f"{prefix}_lclaw_hub", 0.11 * s, 0.11 * s, 0.16 * s, 10, (-0.52 * s, 0.58 * s, 0.98 * s), (0, math.pi / 2, 0), mat=m_m_steel), uv_m_strip, uv_m_strip, axial_u=False),
            map_box_uv(create_box(f"{prefix}_lclaw_top", (0.09 * s, 0.34 * s, 0.10 * s), (-0.52 * s, 0.76 * s, 1.07 * s), (-0.30, 0, 0), bevel=0.02 * s, mat=m_m_steel), uv_m_strip),
            map_box_uv(create_box(f"{prefix}_lclaw_bot", (0.09 * s, 0.34 * s, 0.10 * s), (-0.52 * s, 0.76 * s, 0.89 * s), (0.30, 0, 0), bevel=0.02 * s, mat=m_m_steel), uv_m_strip),
        ]
        # Heavy bipedal armored + hydraulic piston legs (MAT-01 + MAT-05 + MAT-03)
        for sn, sx in [("l", -1), ("r", 1)]:
            parts.extend([
                map_box_uv(create_box(f"{prefix}_thigh_{sn}", (0.26 * s, 0.28 * s, 0.48 * s), (sx * 0.23 * s, 0.04 * s, 0.56 * s), (-0.16, 0, 0), bevel=0.04 * s, mat=m_m_steel), uv_m_strip),
                map_cyl_uv(create_cyl(f"{prefix}_thigh_cab_{sn}", 0.08 * s, 0.07 * s, 0.42 * s, 8, (sx * 0.23 * s, -0.09 * s, 0.56 * s), (-0.16, 0, 0), mat=m_m_cables), uv_m_strip, uv_m_strip, axial_u=True),
                map_cyl_uv(create_cyl(f"{prefix}_knee_{sn}", 0.12 * s, 0.12 * s, 0.24 * s, 10, (sx * 0.25 * s, 0.14 * s, 0.36 * s), (0, math.pi / 2, 0), mat=m_m_pistons), uv_full, uv_full, axial_u=False),
                map_box_uv(create_box(f"{prefix}_shin_{sn}", (0.24 * s, 0.26 * s, 0.42 * s), (sx * 0.25 * s, 0.04 * s, 0.22 * s), (0.20, 0, 0), bevel=0.035 * s, mat=m_m_pistons), uv_full),
                map_box_uv(create_box(f"{prefix}_foot_{sn}", (0.28 * s, 0.38 * s, 0.12 * s), (sx * 0.25 * s, 0.10 * s, 0.06 * s), bevel=0.025 * s, mat=m_m_steel), uv_m_strip),
            ])
        if heavy:
            # Extra juggernaut dorsal shoulder vents, twin cannon barrel & hazard knee shields
            parts.extend([
                map_box_uv(create_box(f"{prefix}_shvent_l", (0.18 * s, 0.20 * s, 0.24 * s), (-0.34 * s, -0.14 * s, 1.76 * s), (-0.22, -0.18, 0), bevel=0.025 * s, mat=m_m_vent), uv_full, uv_full, uv_full),
                map_box_uv(create_box(f"{prefix}_shvent_r", (0.18 * s, 0.20 * s, 0.24 * s), (0.34 * s, -0.14 * s, 1.76 * s), (-0.22, 0.18, 0), bevel=0.025 * s, mat=m_m_vent), uv_full, uv_full, uv_full),
                map_cyl_uv(create_cyl(f"{prefix}_rcannon_bar2", 0.068 * s, 0.060 * s, 0.52 * s, 10, (0.53 * s, 0.82 * s, 1.14 * s), (math.pi / 2 + 0.05, 0, 0), mat=m_m_pistons), uv_full, uv_full, axial_u=True),
                map_box_uv(create_box(f"{prefix}_khaz_l", (0.22 * s, 0.08 * s, 0.18 * s), (-0.25 * s, 0.24 * s, 0.36 * s), bevel=0.015 * s, mat=m_m_hazard), uv_m_strip),
                map_box_uv(create_box(f"{prefix}_khaz_r", (0.22 * s, 0.08 * s, 0.18 * s), (0.25 * s, 0.24 * s, 0.36 * s), bevel=0.015 * s, mat=m_m_hazard), uv_m_strip),
            ])
        return parts

    # 3. Mutante Cibernético (Standard Heavy Biomechanical Mutant)
    e_beast = join_parts(_build_mutant_parts("mb", scale=1.02, heavy=False), "Enemy_Beast", ground_min_z=True)
    e_beast.location = (6.0, 0, 0)

    # 4. Torreta Pesada Avanzada Doble Blindaje (Advanced Heavy Double-Armored Turret Head)
    m_yellow_glow = make_mat("EnYellowGlow", (1.0, 0.85, 0.15), metallic=0.1, roughness=0.2, emission=(1.0, 0.82, 0.12), emission_strength=2.6)
    m_violet_glow = make_mat("EnVioletGlow", (0.72, 0.25, 1.0), metallic=0.1, roughness=0.2, emission=(0.76, 0.28, 1.0), emission_strength=2.6)
    rapid_parts = [
        # Heavy swivel cradle
        map_box_uv(create_box("tr_cradle", (0.68, 0.72, 0.16), (0, -0.02, -0.22), bevel=0.025, mat=m_t_grime), uv_full),
        # Double-armored main central turret block
        map_box_uv(create_box("tr_core", (0.94, 0.96, 0.64), (0, -0.04, 0.08), bevel=0.06, mat=m_t_welds), uv_full),
        # Layered dorsal heavy armor plates + rusted oxidation plating
        map_box_uv(create_box("tr_top_armor", (0.82, 0.80, 0.14), (0, -0.06, 0.43), bevel=0.03, mat=m_t_rust), uv_full),
        map_box_uv(create_box("tr_rear_pack", (0.86, 0.28, 0.50), (0, -0.56, 0.08), bevel=0.04, mat=m_t_grime), uv_full),
        # Top-front hazard stripe brow plate
        map_box_uv(create_box("tr_haz_brow", (0.58, 0.28, 0.12), (0, 0.34, 0.36), (-0.34, 0, 0), bevel=0.02, mat=m_t_hazard), uv_2x1),
        # Double-armored heavy side sponsons (inner welded core + outer heavy steel armor plates)
        map_box_uv(create_box("tr_pod_l", (0.30, 0.84, 0.56), (-0.56, -0.02, 0.08), bevel=0.04, mat=m_t_welds), uv_full),
        map_box_uv(create_box("tr_pod_r", (0.30, 0.84, 0.56), (0.56, -0.02, 0.08), bevel=0.04, mat=m_t_welds), uv_full),
        map_box_uv(create_box("tr_plate_l", (0.12, 0.70, 0.44), (-0.72, -0.04, 0.08), bevel=0.025, mat=m_t_steel), uv_full),
        map_box_uv(create_box("tr_plate_r", (0.12, 0.70, 0.44), (0.72, -0.04, 0.08), bevel=0.025, mat=m_t_steel), uv_full),
        # Sloped hazard stripe shoulder accents on both sponsons
        map_box_uv(create_box("tr_haz_l", (0.20, 0.46, 0.36), (-0.48, 0.24, 0.24), (-0.38, 0, 0), bevel=0.02, mat=m_t_hazard), uv_full),
        map_box_uv(create_box("tr_haz_r", (0.20, 0.46, 0.36), (0.48, 0.24, 0.24), (-0.38, 0, 0), bevel=0.02, mat=m_t_hazard), uv_full),
        # Underslung ammo-belt feed chutes (hydraulic grime)
        map_box_uv(create_box("tr_feed_l", (0.18, 0.44, 0.16), (-0.56, -0.18, -0.22), (0.28, 0, 0), bevel=0.02, mat=m_t_grime), uv_full),
        map_box_uv(create_box("tr_feed_r", (0.18, 0.44, 0.16), (0.56, -0.18, -0.22), (0.28, 0, 0), bevel=0.02, mat=m_t_grime), uv_full),
        # Primary front optical sensor block + 1:1 glowing amber lens
        map_box_uv(create_box("tr_sensor_box", (0.48, 0.18, 0.46), (0, 0.44, 0.08), bevel=0.03, mat=m_t_steel), uv_full),
        map_box_uv(create_box("tr_sensor_lens", (0.38, 0.05, 0.38), (0, 0.53, 0.08), bevel=0.008, mat=m_t_sensor), uv_full, uv_full, uv_full),
        # Secondary elevated top-right optical targeting pod (matching Heavy Turret sheet)
        map_box_uv(create_box("tr_top_pod", (0.28, 0.32, 0.22), (0.26, 0.10, 0.56), bevel=0.025, mat=m_t_steel), uv_full),
        map_box_uv(create_box("tr_top_lens", (0.20, 0.04, 0.16), (0.26, 0.26, 0.56), bevel=0.006, mat=m_t_sensor), uv_full, uv_full, uv_full),
    ]
    # Twin heavy high-caliber cannons with armored shrouds & slotted muzzle brakes
    for side, sx in [("l", -1), ("r", 1)]:
        rapid_parts.extend([
            map_cyl_uv(create_cyl(f"tr_shroud_{side}", 0.15, 0.135, 0.30, 12, (sx * 0.56, 0.46, 0.04), (math.pi / 2, 0, 0), mat=m_t_welds), uv_full, uv_full, axial_u=True),
            map_cyl_uv(create_cyl(f"tr_collar_{side}", 0.125, 0.115, 0.22, 12, (sx * 0.56, 0.68, 0.04), (math.pi / 2, 0, 0), mat=m_t_grime), uv_full, uv_full, axial_u=True),
            map_cyl_uv(create_cyl(f"tr_bar_{side}", 0.082, 0.076, 0.66, 12, (sx * 0.56, 0.98, 0.04), (math.pi / 2, 0, 0), mat=m_t_steel), uv_2x1, uv_full, axial_u=True),
            map_cyl_uv(create_cyl(f"tr_muzzle_{side}", 0.104, 0.100, 0.18, 12, (sx * 0.56, 1.32, 0.04), (math.pi / 2, 0, 0), mat=m_t_rust), uv_full, uv_full, axial_u=True),
        ])
    t_rapid = join_parts(rapid_parts, "Enemy_Turret_Rapid_Head", ground_min_z=False)
    t_rapid.location = (0, 2.5, 1.05)

    # 5. Torreta Láser Rastreadora (Tracking Laser Prism Head with RF-04 Industrial Textures)
    laser_parts = [
        map_box_uv(create_box("tl_body", (0.64, 0.88, 0.64), (0, -0.04, 0.06), bevel=0.05, mat=m_t_steel), uv_full),
        map_box_uv(create_box("tl_fin_t", (0.20, 0.74, 0.34), (0, 0.02, 0.48), bevel=0.03, mat=m_t_welds), uv_full),
        map_box_uv(create_box("tl_haz_l", (0.10, 0.56, 0.26), (-0.34, 0.04, 0.08), bevel=0.02, mat=m_t_hazard), uv_full),
        map_box_uv(create_box("tl_haz_r", (0.10, 0.56, 0.26), (0.34, 0.04, 0.08), bevel=0.02, mat=m_t_hazard), uv_full),
        map_box_uv(create_box("tl_rear", (0.56, 0.22, 0.48), (0, -0.52, 0.06), bevel=0.03, mat=m_t_rust), uv_full),
        map_cyl_uv(create_cyl("tl_lens_housing", 0.26, 0.20, 0.44, 12, (0, 0.52, 0.06), (math.pi / 2, 0, 0), mat=m_t_grime), uv_full, uv_full, axial_u=True),
        create_cyl("tl_lens_core", 0.16, 0.16, 0.10, 12, (0, 0.74, 0.06), (math.pi / 2, 0, 0), mat=m_violet_glow),
        create_box("tl_rail_l", (0.08, 0.95, 0.10), (-0.26, 0.50, 0.06), bevel=0.015, mat=m_cyan_glow),
        create_box("tl_rail_r", (0.08, 0.95, 0.10), (0.26, 0.50, 0.06), bevel=0.015, mat=m_cyan_glow),
    ]
    t_laser = join_parts(laser_parts, "Enemy_Turret_Laser_Head", ground_min_z=False)
    t_laser.location = (0, 5.0, 1.05)

    # 6. Acechador Cibernético (Lean Fast Leaping Stalker Mutant with MAT-01..MAT-05 Textures)
    stalker_parts = [
        map_cyl_uv(create_cyl("st_chest", 0.30, 0.38, 0.76, 10, (0, 0.25, 0.92), (math.pi / 2 - 0.24, 0, 0), mat=m_m_steel), uv_2x1, uv_full, axial_u=False),
        map_cyl_uv(create_cyl("st_abd", 0.22, 0.28, 0.66, 10, (0, -0.34, 0.86), (math.pi / 2 + 0.18, 0, 0), mat=m_m_cables), uv_2x1, uv_full, axial_u=False),
        map_box_uv(create_box("st_haz_top", (0.36, 0.38, 0.10), (0, 0.26, 1.24), (-0.20, 0, 0), bevel=0.02, mat=m_m_hazard), uv_full),
        map_box_uv(create_box("st_skull", (0.34, 0.56, 0.22), (0, 0.96, 1.08), (0.14, 0, 0), bevel=0.04, mat=m_m_steel), uv_full),
        map_box_uv(create_box("st_jaw", (0.24, 0.42, 0.10), (0, 1.08, 0.88), (-0.32, 0, 0), bevel=0.02, mat=m_m_pistons), uv_full),
        map_box_uv(create_box("st_visor", (0.30, 0.10, 0.07), (0, 1.20, 1.12), bevel=0.01, mat=m_m_visor), uv_m_visor_slit, uv_m_visor_slit, uv_m_visor_slit),
        map_box_uv(create_box("st_vent_top", (0.16, 0.22, 0.09), (0, 0.06, 1.26), bevel=0.015, mat=m_m_vent), uv_full, uv_full, uv_full),
        create_cyl("st_blade_t1", 0.05, 0.008, 0.48, 6, (0, 0.32, 1.38), (-0.45, 0, 0), mat=m_violet_glow),
        create_cyl("st_blade_t2", 0.045, 0.008, 0.42, 6, (0, -0.08, 1.30), (-0.52, 0, 0), mat=m_violet_glow),
    ]
    for sn, sx in [("l", -1), ("r", 1)]:
        stalker_parts.extend([
            map_cyl_uv(create_cyl(f"st_fup_{sn}", 0.095, 0.075, 0.58, 8, (sx * 0.40, 0.38, 0.72), (-0.42, 0, 0), mat=m_m_steel), uv_full, uv_full, axial_u=True),
            map_cyl_uv(create_cyl(f"st_flo_{sn}", 0.07, 0.045, 0.62, 8, (sx * 0.38, 0.54, 0.28), (0.38, 0, 0), mat=m_m_pistons), uv_full, uv_full, axial_u=True),
            create_cyl(f"st_scythe_{sn}", 0.032, 0.005, 0.36, 6, (sx * 0.38, 0.76, 0.08), (math.pi / 2 + 0.15, 0, 0), mat=m_violet_glow),
            map_cyl_uv(create_cyl(f"st_hup_{sn}", 0.11, 0.08, 0.56, 8, (sx * 0.36, -0.56, 0.72), (0.46, 0, 0), mat=m_m_pistons), uv_full, uv_full, axial_u=True),
            map_cyl_uv(create_cyl(f"st_hlo_{sn}", 0.07, 0.05, 0.56, 8, (sx * 0.36, -0.70, 0.28), (-0.36, 0, 0), mat=m_m_steel), uv_full, uv_full, axial_u=True),
        ])
    stalker_parts.append(map_cyl_uv(create_cyl("st_tail1", 0.07, 0.04, 0.75, 8, (0, -1.02, 1.05), (math.pi / 2 + 0.52, 0, 0), mat=m_m_cables), uv_2x1, uv_full, axial_u=True))
    stalker_parts.append(create_cyl("st_tail2", 0.04, 0.008, 0.52, 6, (0, -1.52, 1.38), (math.pi / 2 + 0.85, 0, 0), mat=m_violet_glow))
    e_stalker = join_parts(stalker_parts, "Enemy_Beast_Stalker", ground_min_z=True)
    e_stalker.location = (9.5, 0, 0)

    # 7. Mutante Cibernético Alfa (Massive Armored Heavy Biomechanical Juggernaut)
    e_heavy = join_parts(_build_mutant_parts("hb", scale=1.24, heavy=True), "Enemy_Beast_Heavy", ground_min_z=True)
    e_heavy.location = (13.0, 0, 0)

    export_glb("enemies.glb")


def make_mat_pbr(
    name,
    base_color,
    metallic=0.5,
    roughness=0.45,
    emission=None,
    emission_strength=0.0,
    coat=0.0,
    coat_roughness=0.15,
):
    mat = make_mat(name, base_color, metallic, roughness, emission, emission_strength)
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    if coat > 0.0 and "Coat Weight" in bsdf.inputs:
        bsdf.inputs["Coat Weight"].default_value = coat
        bsdf.inputs["Coat Roughness"].default_value = coat_roughness
    return mat


def finalize_sculpt_obj(name, bm, loc=(0, 0, 0), rot=(0, 0, 0), mat=None, smooth=True, top_tint=(1.0, 1.0, 1.0), bot_tint=(0.64, 0.68, 0.76)):
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    if smooth:
        for poly in mesh.polygons:
            poly.use_smooth = True
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    obj.location = loc
    obj.rotation_euler = rot
    if mat:
        obj.data.materials.append(mat)
    add_uv_and_vcol(obj, top_tint=top_tint, bot_tint=bot_tint)
    return obj


def create_sphere(name, radius, scale=(1.0, 1.0, 1.0), segs=20, rings=12, loc=(0, 0, 0), rot=(0, 0, 0), mat=None, smooth=True):
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=segs, v_segments=rings, radius=radius)
    bmesh.ops.scale(bm, vec=Vector(scale), verts=bm.verts)
    return finalize_sculpt_obj(name, bm, loc=loc, rot=rot, mat=mat, smooth=smooth)


def create_capsule(name, r_bot, r_top, length, segs=16, cap_rings=4, loc=(0, 0, 0), rot=(0, 0, 0), mat=None, smooth=True):
    """Smooth tapered capsule centered at origin along local Z axis."""
    bm = bmesh.new()
    half = max(0.001, length * 0.5)
    ring_verts = []

    # Bottom hemisphere cap
    bot_pole = bm.verts.new((0.0, 0.0, -half - r_bot))
    for i in range(1, cap_rings + 1):
        phi = -math.pi * 0.5 + (math.pi * 0.5) * (i / cap_rings)
        z = -half + r_bot * math.sin(phi)
        r = r_bot * math.cos(phi)
        ring = [bm.verts.new((r * math.cos(2 * math.pi * j / segs), r * math.sin(2 * math.pi * j / segs), z)) for j in range(segs)]
        ring_verts.append(ring)

    # Mid-section rings for smooth taper & curvature
    for t in (0.33, 0.67):
        z = -half + length * t
        r = r_bot * (1.0 - t) + r_top * t
        ring = [bm.verts.new((r * math.cos(2 * math.pi * j / segs), r * math.sin(2 * math.pi * j / segs), z)) for j in range(segs)]
        ring_verts.append(ring)

    # Top hemisphere cap
    for i in range(0, cap_rings):
        phi = (math.pi * 0.5) * (i / cap_rings)
        z = half + r_top * math.sin(phi)
        r = r_top * math.cos(phi)
        ring = [bm.verts.new((r * math.cos(2 * math.pi * j / segs), r * math.sin(2 * math.pi * j / segs), z)) for j in range(segs)]
        ring_verts.append(ring)
    top_pole = bm.verts.new((0.0, 0.0, half + r_top))

    # Faces: bottom fan
    for j in range(segs):
        jn = (j + 1) % segs
        bm.faces.new((bot_pole, ring_verts[0][jn], ring_verts[0][j]))
    # Quads between rings
    for k in range(len(ring_verts) - 1):
        r0 = ring_verts[k]
        r1 = ring_verts[k + 1]
        for j in range(segs):
            jn = (j + 1) % segs
            bm.faces.new((r0[j], r0[jn], r1[jn], r1[j]))
    # Top fan
    last = ring_verts[-1]
    for j in range(segs):
        jn = (j + 1) % segs
        bm.faces.new((last[j], last[jn], top_pole))

    return finalize_sculpt_obj(name, bm, loc=loc, rot=rot, mat=mat, smooth=smooth)


def create_limb(name, p0, p1, r0, r1, segs=14, mat=None):
    """Connect two 3D points with a smoothly tapered capsule."""
    v0 = Vector(p0)
    v1 = Vector(p1)
    diff = v1 - v0
    length = max(0.01, diff.length)
    mid = (v0 + v1) * 0.5
    q = Vector((0, 0, 1)).rotation_difference(diff.normalized())
    return create_capsule(name, r0, r1, length, segs=segs, cap_rings=3, loc=mid, rot=q.to_euler(), mat=mat, smooth=True)


def create_loft(name, rings_spec, segs=20, cap_bottom=True, cap_top=True, loc=(0, 0, 0), rot=(0, 0, 0), mat=None, smooth=True):
    """Loft a smooth superellipse hull along Z.
    rings_spec: list of (z, rx, ry, y_off, power) where power=2.0 is ellipse, 2.8-3.5 is sculpted armor contour.
    """
    bm = bmesh.new()
    rings = []
    for spec in rings_spec:
        z, rx, ry, y_off, p = spec
        exp = 2.0 / max(1.2, p)
        ring = []
        for j in range(segs):
            ang = 2.0 * math.pi * j / segs
            ca, sa = math.cos(ang), math.sin(ang)
            x = rx * math.copysign(abs(ca) ** exp, ca)
            y = ry * math.copysign(abs(sa) ** exp, sa) + y_off
            ring.append(bm.verts.new((x, y, z)))
        rings.append(ring)

    for k in range(len(rings) - 1):
        r0, r1 = rings[k], rings[k + 1]
        for j in range(segs):
            jn = (j + 1) % segs
            bm.faces.new((r0[j], r0[jn], r1[jn], r1[j]))

    if cap_bottom:
        c_bot = bm.verts.new((0.0, rings_spec[0][3], rings_spec[0][0] - 0.008))
        for j in range(segs):
            jn = (j + 1) % segs
            bm.faces.new((c_bot, rings[0][jn], rings[0][j]))
    if cap_top:
        c_top = bm.verts.new((0.0, rings_spec[-1][3], rings_spec[-1][0] + 0.008))
        for j in range(segs):
            jn = (j + 1) % segs
            bm.faces.new((rings[-1][j], rings[-1][jn], c_top))

    return finalize_sculpt_obj(name, bm, loc=loc, rot=rot, mat=mat, smooth=smooth)


def create_visor_wrap(name, radius_x, radius_y, height, arc_deg=145.0, thickness=0.022, segs=18, loc=(0, 0, 0), rot=(0, 0, 0), mat=None):
    """Curved wrap-around sci-fi visor band facing +Y."""
    bm = bmesh.new()
    half_arc = math.radians(arc_deg * 0.5)
    hz = height * 0.5
    front_ring_b, front_ring_t = [], []
    back_ring_b, back_ring_t = [], []
    for i in range(segs + 1):
        t = i / segs
        # Angle centered at +Y (pi/2)
        ang = math.pi * 0.5 - half_arc + (2.0 * half_arc) * t
        ca, sa = math.cos(ang), math.sin(ang)
        # Slight vertical taper near the temples
        edge_taper = 1.0 - 0.28 * ((2.0 * t - 1.0) ** 2)
        z_h = hz * edge_taper
        ox, oy = radius_x * ca, radius_y * sa
        ix, iy = (radius_x - thickness) * ca, (radius_y - thickness) * sa
        front_ring_b.append(bm.verts.new((ox, oy, -z_h)))
        front_ring_t.append(bm.verts.new((ox, oy, z_h)))
        back_ring_b.append(bm.verts.new((ix, iy, -z_h)))
        back_ring_t.append(bm.verts.new((ix, iy, z_h)))

    for i in range(segs):
        bm.faces.new((front_ring_b[i], front_ring_b[i + 1], front_ring_t[i + 1], front_ring_t[i]))
        bm.faces.new((back_ring_b[i + 1], back_ring_b[i], back_ring_t[i], back_ring_t[i + 1]))
        bm.faces.new((front_ring_t[i], front_ring_t[i + 1], back_ring_t[i + 1], back_ring_t[i]))
        bm.faces.new((back_ring_b[i], back_ring_b[i + 1], front_ring_b[i + 1], front_ring_b[i]))
    # End caps
    bm.faces.new((back_ring_b[0], front_ring_b[0], front_ring_t[0], back_ring_t[0]))
    bm.faces.new((front_ring_b[-1], back_ring_b[-1], back_ring_t[-1], front_ring_t[-1]))

    return finalize_sculpt_obj(name, bm, loc=loc, rot=rot, mat=mat, smooth=True)


def create_torus(name, major_r, minor_r, major_segs=28, minor_segs=10, loc=(0, 0, 0), rot=(0, 0, 0), mat=None, smooth=True):
    bm = bmesh.new()
    rings = []
    for i in range(major_segs):
        theta = 2.0 * math.pi * i / major_segs
        ct, st = math.cos(theta), math.sin(theta)
        ring = []
        for j in range(minor_segs):
            phi = 2.0 * math.pi * j / minor_segs
            cp, sp = math.cos(phi), math.sin(phi)
            r = major_r + minor_r * cp
            ring.append(bm.verts.new((r * ct, r * st, minor_r * sp)))
        rings.append(ring)
    for i in range(major_segs):
        inext = (i + 1) % major_segs
        for j in range(minor_segs):
            jnext = (j + 1) % minor_segs
            bm.faces.new((rings[i][j], rings[inext][j], rings[inext][jnext], rings[i][jnext]))
    return finalize_sculpt_obj(name, bm, loc=loc, rot=rot, mat=mat, smooth=smooth)


def create_cable(name, points, radius=0.018, segs=8, mat=None):
    """Sweep a smooth tube along a 3D polyline."""
    bm = bmesh.new()
    pts = [Vector(p) for p in points]
    rings = []
    for idx, p in enumerate(pts):
        if idx == 0:
            tangent = (pts[1] - pts[0]).normalized()
        elif idx == len(pts) - 1:
            tangent = (pts[-1] - pts[-2]).normalized()
        else:
            tangent = (pts[idx + 1] - pts[idx - 1]).normalized()
        up = Vector((0, 0, 1)) if abs(tangent.z) < 0.9 else Vector((1, 0, 0))
        side = tangent.cross(up).normalized()
        binorm = side.cross(tangent).normalized()
        ring = []
        for j in range(segs):
            ang = 2.0 * math.pi * j / segs
            offset = (side * math.cos(ang) + binorm * math.sin(ang)) * radius
            ring.append(bm.verts.new(p + offset))
        rings.append(ring)
    for k in range(len(rings) - 1):
        for j in range(segs):
            jn = (j + 1) % segs
            bm.faces.new((rings[k][j], rings[k][jn], rings[k + 1][jn], rings[k + 1][j]))
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])
    return finalize_sculpt_obj(name, bm, mat=mat, smooth=True)


def create_swept_fin(name, profile_yz, thickness, bevel=0.008, loc=(0, 0, 0), rot=(0, 0, 0), mat=None):
    """Extrude a 2D (y, z) polygon profile along X with beveled edges for sleek wings, crests, and coat panels."""
    bm = bmesh.new()
    hx = thickness * 0.5
    v_l = [bm.verts.new((-hx, y, z)) for (y, z) in profile_yz]
    v_r = [bm.verts.new((hx, y, z)) for (y, z) in profile_yz]
    bm.faces.new(list(reversed(v_l)))
    bm.faces.new(v_r)
    n = len(profile_yz)
    for i in range(n):
        inext = (i + 1) % n
        bm.faces.new((v_l[i], v_l[inext], v_r[inext], v_r[i]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    if bevel > 0:
        bmesh.ops.bevel(bm, geom=list(bm.edges), offset=min(bevel, thickness * 0.35), segments=2, affect="EDGES")
    return finalize_sculpt_obj(name, bm, loc=loc, rot=rot, mat=mat, smooth=False)


def join_parts_centered(parts, final_name, ground_min_z=True):
    """Join parts cleanly with origin at (0, 0, 0) so each runner is centered on its turntable pivot with minZ=0."""
    bpy.ops.object.select_all(action="DESELECT")
    for p in parts:
        p.select_set(True)
    bpy.context.view_layer.objects.active = parts[0]
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    if len(parts) > 1:
        bpy.ops.object.join()
    obj = bpy.context.view_layer.objects.active
    obj.name = final_name
    obj.data.name = final_name + "_Mesh"
    if ground_min_z:
        min_z = min(v.co.z for v in obj.data.vertices)
        for v in obj.data.vertices:
            v.co.z -= min_z
    obj.location = (0.0, 0.0, 0.0)
    return obj


def build_runners():
    """Build 4 high-detail sculpted sci-fi arena combatant 3D character models for StronggFall."""
    clear_scene()

    # Shared PBR Materials with balanced metallic/clearcoat contrast (avoids washed-out silver glare)
    m_suit = make_mat_pbr("RunUndersuit", (0.045, 0.052, 0.075), metallic=0.18, roughness=0.74)
    m_carbon = make_mat_pbr("RunCarbonMesh", (0.075, 0.088, 0.118), metallic=0.32, roughness=0.58)
    m_dark = make_mat_pbr("RunDarkArmor", (0.085, 0.105, 0.145), metallic=0.62, roughness=0.38, coat=0.25, coat_roughness=0.22)
    m_gunmetal = make_mat_pbr("RunGunmetal", (0.19, 0.23, 0.30), metallic=0.68, roughness=0.36, coat=0.20)
    m_titanium = make_mat_pbr("RunTitanium", (0.44, 0.49, 0.58), metallic=0.80, roughness=0.26, coat=0.35)
    m_chrome = make_mat_pbr("RunChromeJoint", (0.62, 0.67, 0.74), metallic=0.90, roughness=0.18)
    m_visor_glass = make_mat_pbr("RunVisorGlass", (0.015, 0.02, 0.035), metallic=0.88, roughness=0.06, coat=0.95, coat_roughness=0.04)

    # Runner 1: Wuschelkopf (Industrial Hazard Orange + Charcoal Juggernaut)
    m_orange = make_mat_pbr("RunOrange", (0.94, 0.34, 0.04), metallic=0.32, roughness=0.34, coat=0.45, coat_roughness=0.16)
    m_orange_dark = make_mat_pbr("RunOrangeDark", (0.46, 0.16, 0.03), metallic=0.50, roughness=0.42)
    m_orange_glow = make_mat_pbr("RunOrangeGlow", (1.0, 0.54, 0.10), metallic=0.05, roughness=0.12, emission=(1.0, 0.48, 0.06), emission_strength=4.2)

    # Runner 2: Ospen (Electric Cyan + Satin Silver Aero Speedster)
    m_cyan = make_mat_pbr("RunCyan", (0.04, 0.64, 0.86), metallic=0.38, roughness=0.26, coat=0.65, coat_roughness=0.10)
    m_silver = make_mat_pbr("RunAeroSilver", (0.42, 0.48, 0.58), metallic=0.76, roughness=0.26, coat=0.45)
    m_cyan_glow = make_mat_pbr("RunCyanGlow", (0.14, 0.96, 1.0), metallic=0.05, roughness=0.12, emission=(0.12, 0.95, 1.0), emission_strength=4.4)

    # Runner 3: Crisnow (Ice Blue + Tactical Slate Marksman)
    m_ice = make_mat_pbr("RunIceBlue", (0.10, 0.44, 0.88), metallic=0.40, roughness=0.28, coat=0.48, coat_roughness=0.14)
    m_slate = make_mat_pbr("RunTacticalSlate", (0.095, 0.12, 0.18), metallic=0.52, roughness=0.42, coat=0.18)
    m_coat = make_mat_pbr("RunCoatFabric", (0.075, 0.10, 0.165), metallic=0.14, roughness=0.68)
    m_ice_glow = make_mat_pbr("RunIceGlow", (0.28, 0.84, 1.0), metallic=0.05, roughness=0.12, emission=(0.24, 0.84, 1.0), emission_strength=4.4)

    # Runner 4: NoCode (Royal Violet + Obsidian + Radiant Gold Trickster)
    m_violet = make_mat_pbr("RunViolet", (0.48, 0.14, 0.84), metallic=0.36, roughness=0.30, coat=0.55, coat_roughness=0.12)
    m_indigo = make_mat_pbr("RunIndigoCloth", (0.10, 0.055, 0.20), metallic=0.18, roughness=0.62)
    m_violet_glow = make_mat_pbr("RunVioletGlow", (0.82, 0.34, 1.0), metallic=0.05, roughness=0.12, emission=(0.84, 0.34, 1.0), emission_strength=4.4)
    m_gold = make_mat_pbr("RunGoldTrim", (0.94, 0.72, 0.16), metallic=0.88, roughness=0.22, coat=0.45)
    m_gold_glow = make_mat_pbr("RunGoldGlow", (1.0, 0.80, 0.22), metallic=0.10, roughness=0.14, emission=(1.0, 0.76, 0.16), emission_strength=4.0)

    def build_sculpted_base(prefix, sw, sh, primary_mat, secondary_mat, accent_mat, glow_mat, stance_w=0.18, arm_spread=1.0, chest_bulk=1.0):
        """Build a sculpted athletic sci-fi combatant base with heroic stance, articulated joints, and contoured armor."""
        parts = []

        # Joint landmarks (subtle heroic athletic stance: left foot slightly forward, knees slightly bent, elbows bent ready)
        foot_l = (-stance_w * sw, 0.035, 0.08 * sh)
        foot_r = (stance_w * sw, -0.035, 0.08 * sh)
        ankle_l = (-stance_w * sw, 0.02, 0.15 * sh)
        ankle_r = (stance_w * sw, -0.04, 0.15 * sh)
        knee_l = (-stance_w * 0.96 * sw, 0.07, 0.54 * sh)
        knee_r = (stance_w * 0.96 * sw, 0.02, 0.54 * sh)
        hip_l = (-0.115 * sw, 0.0, 0.93 * sh)
        hip_r = (0.115 * sw, 0.0, 0.93 * sh)

        sh_l = (-0.28 * sw * chest_bulk, -0.01, 1.43 * sh)
        sh_r = (0.28 * sw * chest_bulk, -0.01, 1.43 * sh)
        elb_l = (-0.36 * sw * arm_spread, -0.06, 1.13 * sh)
        elb_r = (0.36 * sw * arm_spread, -0.06, 1.13 * sh)
        wrist_l = (-0.31 * sw * arm_spread, 0.13, 0.95 * sh)
        wrist_r = (0.31 * sw * arm_spread, 0.13, 0.95 * sh)

        # --- LEGS, JOINTS, GREAVES & SCULPTED BOOTS ---
        for sn, sx, foot, ankle, knee, hip in [
            ("l", -1, foot_l, ankle_l, knee_l, hip_l),
            ("r", 1, foot_r, ankle_r, knee_r, hip_r),
        ]:
            # Undersuit thighs & calves
            parts.append(create_limb(f"{prefix}_thigh_{sn}", knee, hip, 0.072 * sw, 0.095 * sw, segs=14, mat=m_suit))
            parts.append(create_limb(f"{prefix}_calf_{sn}", ankle, knee, 0.058 * sw, 0.074 * sw, segs=14, mat=m_suit))

            # Sculpted outer thigh armor plate
            thigh_mid = (Vector(knee) * 0.42 + Vector(hip) * 0.58)
            parts.append(create_capsule(
                f"{prefix}_thigh_arm_{sn}", 0.068 * sw, 0.088 * sw, 0.24 * sh, segs=12,
                loc=(thigh_mid.x + sx * 0.024 * sw, thigh_mid.y + 0.015, thigh_mid.z),
                rot=(0.08, sx * 0.06, 0), mat=primary_mat
            ))

            # Knee ball joint + sculpted armored knee guard
            parts.append(create_sphere(f"{prefix}_knee_j_{sn}", 0.064 * sw, scale=(1.0, 1.05, 1.0), segs=14, rings=10, loc=knee, mat=m_chrome))
            parts.append(create_loft(
                f"{prefix}_knee_pad_{sn}",
                [
                    (-0.065 * sh, 0.055 * sw, 0.035 * sw, 0.045, 2.6),
                    (0.0, 0.074 * sw, 0.048 * sw, 0.058, 3.0),
                    (0.065 * sh, 0.052 * sw, 0.030 * sw, 0.042, 2.5),
                ],
                segs=14, loc=knee, mat=accent_mat
            ))

            # Sculpted greave / shin armor wrapping front & sides of calf
            shin_mid = (Vector(ankle) * 0.52 + Vector(knee) * 0.48)
            parts.append(create_loft(
                f"{prefix}_greave_{sn}",
                [
                    (-0.16 * sh, 0.066 * sw, 0.076 * sw, 0.012, 2.6),
                    (0.0, 0.082 * sw, 0.094 * sw, 0.022, 2.8),
                    (0.15 * sh, 0.076 * sw, 0.086 * sw, 0.016, 2.6),
                ],
                segs=16, loc=shin_mid, rot=(-0.10, 0, 0), mat=primary_mat
            ))

            # Ankle joint collar
            parts.append(create_sphere(f"{prefix}_ankle_{sn}", 0.058 * sw, segs=12, rings=8, loc=ankle, mat=m_chrome))

            # Sculpted sci-fi boot (heel + contoured arch + sloped armored toe cap)
            toe_yaw = sx * -0.14
            parts.append(create_loft(
                f"{prefix}_boot_body_{sn}",
                [
                    (0.0, 0.082 * sw, 0.135 * sw, 0.045, 3.0),
                    (0.045 * sh, 0.086 * sw, 0.140 * sw, 0.048, 3.0),
                    (0.095 * sh, 0.074 * sw, 0.105 * sw, 0.025, 2.6),
                    (0.135 * sh, 0.066 * sw, 0.078 * sw, 0.005, 2.3),
                ],
                segs=16, loc=(foot[0], foot[1], 0.0), rot=(0, 0, toe_yaw), mat=secondary_mat
            ))
            # Boot armored toe cap accent
            parts.append(create_sphere(
                f"{prefix}_boot_toe_{sn}", 0.065 * sw, scale=(1.15, 1.35, 0.65), segs=14, rings=10,
                loc=(foot[0] - sx * 0.012, foot[1] + 0.105 * sw, 0.045 * sh), rot=(0, 0, toe_yaw), mat=accent_mat
            ))

        # --- PELVIS, BELT & SCULPTED V-TAPER TORSO ---
        parts.append(create_loft(
            f"{prefix}_pelvis",
            [
                (0.84 * sh, 0.13 * sw, 0.105 * sw, 0.0, 2.6),
                (0.92 * sh, 0.185 * sw, 0.132 * sw, 0.005, 2.8),
                (1.00 * sh, 0.165 * sw, 0.120 * sw, 0.005, 2.5),
            ],
            segs=18, mat=m_carbon
        ))
        # Armored utility belt ring + central buckle
        parts.append(create_loft(
            f"{prefix}_belt",
            [
                (0.95 * sh, 0.182 * sw, 0.136 * sw, 0.006, 3.0),
                (1.02 * sh, 0.178 * sw, 0.134 * sw, 0.006, 3.0),
            ],
            segs=18, mat=secondary_mat
        ))
        # Sculpted abdominal ribcage & V-taper armored chest
        parts.append(create_loft(
            f"{prefix}_abdomen",
            [
                (1.00 * sh, 0.155 * sw, 0.115 * sw, 0.004, 2.5),
                (1.12 * sh, 0.178 * sw, 0.132 * sw, 0.010, 2.6),
                (1.22 * sh, 0.215 * sw * chest_bulk, 0.155 * sw * chest_bulk, 0.016, 2.8),
            ],
            segs=20, mat=m_suit
        ))
        parts.append(create_loft(
            f"{prefix}_chest_cuirass",
            [
                (1.16 * sh, 0.205 * sw * chest_bulk, 0.152 * sw * chest_bulk, 0.014, 2.8),
                (1.28 * sh, 0.258 * sw * chest_bulk, 0.186 * sw * chest_bulk, 0.022, 3.1),
                (1.40 * sh, 0.275 * sw * chest_bulk, 0.182 * sw * chest_bulk, 0.014, 3.0),
                (1.48 * sh, 0.215 * sw * chest_bulk, 0.145 * sw * chest_bulk, 0.002, 2.6),
            ],
            segs=22, mat=primary_mat
        ))
        # Layered sculpted pectoral armor plates (left & right angled for crisp sci-fi definition)
        for sn, sx in [("l", -1), ("r", 1)]:
            parts.append(create_loft(
                f"{prefix}_pec_{sn}",
                [
                    (-0.085 * sh, 0.072 * sw * chest_bulk, 0.036 * sw, 0.0, 3.0),
                    (0.0, 0.095 * sw * chest_bulk, 0.048 * sw, 0.010, 3.2),
                    (0.085 * sh, 0.082 * sw * chest_bulk, 0.038 * sw, 0.0, 2.8),
                ],
                segs=14,
                loc=(sx * 0.105 * sw * chest_bulk, 0.158 * sw * chest_bulk, 1.32 * sh),
                rot=(-0.12, 0, sx * -0.24),
                mat=accent_mat
            ))
        # Central glowing chest core housing + emissive core
        parts.append(create_torus(
            f"{prefix}_core_ring", 0.056 * sw, 0.014 * sw, major_segs=18, minor_segs=8,
            loc=(0, 0.192 * sw * chest_bulk, 1.31 * sh), rot=(math.pi * 0.5 - 0.10, 0, 0), mat=m_titanium
        ))
        parts.append(create_sphere(
            f"{prefix}_core_glow", 0.046 * sw, scale=(1.0, 0.55, 1.0), segs=16, rings=10,
            loc=(0, 0.194 * sw * chest_bulk, 1.31 * sh), mat=glow_mat
        ))

        # --- ARMS, ELBOWS, GAUNTLETS & FISTS ---
        for sn, sx, sh_p, elb_p, wr_p in [
            ("l", -1, sh_l, elb_l, wrist_l),
            ("r", 1, sh_r, elb_r, wrist_r),
        ]:
            # Shoulder & elbow ball joints
            parts.append(create_sphere(f"{prefix}_sh_j_{sn}", 0.072 * sw, segs=14, rings=10, loc=sh_p, mat=m_chrome))
            parts.append(create_sphere(f"{prefix}_elb_j_{sn}", 0.056 * sw, segs=12, rings=8, loc=elb_p, mat=m_chrome))

            # Bicep & forearm undersuit
            parts.append(create_limb(f"{prefix}_bicep_{sn}", elb_p, sh_p, 0.054 * sw, 0.068 * sw, segs=12, mat=m_suit))
            parts.append(create_limb(f"{prefix}_forearm_{sn}", wr_p, elb_p, 0.046 * sw, 0.058 * sw, segs=12, mat=m_suit))

            # Sculpted outer bicep armor cuff
            bi_mid = (Vector(elb_p) * 0.45 + Vector(sh_p) * 0.55)
            parts.append(create_capsule(
                f"{prefix}_bi_arm_{sn}", 0.056 * sw, 0.068 * sw, 0.14 * sh, segs=12,
                loc=(bi_mid.x + sx * 0.014, bi_mid.y, bi_mid.z), rot=(0.14, sx * 0.22, 0), mat=secondary_mat
            ))

            # Sculpted armored gauntlet along forearm
            fa_vec = Vector(wr_p) - Vector(elb_p)
            fa_mid = Vector(elb_p) * 0.38 + Vector(wr_p) * 0.62
            fa_q = Vector((0, 0, 1)).rotation_difference(fa_vec.normalized())
            parts.append(create_capsule(
                f"{prefix}_gaunt_{sn}", 0.058 * sw, 0.066 * sw, 0.18 * sh, segs=14,
                loc=fa_mid, rot=fa_q.to_euler(), mat=primary_mat
            ))

            # Armored fist / gloved hand
            hand_pos = Vector(wr_p) + fa_vec.normalized() * (0.065 * sh)
            parts.append(create_sphere(
                f"{prefix}_fist_{sn}", 0.056 * sw, scale=(0.95, 1.15, 1.05), segs=12, rings=8,
                loc=hand_pos, rot=fa_q.to_euler(), mat=secondary_mat
            ))

        # --- NECK & GORGET COLLAR ---
        parts.append(create_capsule(f"{prefix}_neck", 0.068, 0.064, 0.11 * sh, segs=14, loc=(0, 0.0, 1.52 * sh), mat=m_carbon))
        parts.append(create_torus(
            f"{prefix}_gorget", 0.118 * sw, 0.028 * sw, major_segs=20, minor_segs=8,
            loc=(0, -0.005, 1.49 * sh), rot=(0.14, 0, 0), mat=secondary_mat
        ))

        return parts, {
            "sh_l": sh_l, "sh_r": sh_r,
            "elb_l": elb_l, "elb_r": elb_r,
            "wrist_l": wrist_l, "wrist_r": wrist_r,
            "knee_l": knee_l, "knee_r": knee_r,
            "ankle_l": ankle_l, "ankle_r": ankle_r,
            "hip_l": hip_l, "hip_r": hip_r,
        }

    # =========================================================================
    # 1. WUSCHELKOPF — Heavy Armored Juggernaut (Tanque Blindado)
    # =========================================================================
    sw, sh = 1.16, 1.04
    wk_parts, wk_j = build_sculpted_base(
        "wk", sw, sh, m_dark, m_gunmetal, m_orange, m_orange_glow,
        stance_w=0.20, arm_spread=1.08, chest_bulk=1.12
    )
    # Sculpted Juggernaut Helmet (rounded armored dome + brow shield + jaw guard + wrap visor + twin crests)
    wk_parts.extend([
        create_loft(
            "wk_helm_shell",
            [
                (1.56 * sh, 0.105, 0.120, 0.012, 2.5),
                (1.64 * sh, 0.135, 0.158, 0.015, 2.6),
                (1.74 * sh, 0.142, 0.165, 0.008, 2.4),
                (1.83 * sh, 0.118, 0.138, -0.004, 2.2),
                (1.88 * sh, 0.068, 0.082, -0.010, 2.0),
            ],
            segs=22, mat=m_dark
        ),
        # Armored brow overhang & jaw plate
        create_visor_wrap("wk_brow", 0.148, 0.168, 0.044, arc_deg=155, thickness=0.028, loc=(0, 0.010, 1.755 * sh), mat=m_gunmetal),
        create_visor_wrap("wk_visor_back", 0.142, 0.164, 0.078, arc_deg=146, thickness=0.018, loc=(0, 0.012, 1.695 * sh), mat=m_visor_glass),
        create_visor_wrap("wk_visor_glow", 0.148, 0.170, 0.046, arc_deg=132, thickness=0.015, loc=(0, 0.018, 1.695 * sh), mat=m_orange_glow),
        create_visor_wrap("wk_jaw", 0.138, 0.158, 0.056, arc_deg=124, thickness=0.028, loc=(0, 0.016, 1.615 * sh), mat=m_orange_dark),
        # Aggressive swept-back central juggernaut ridge crest + armored ear comms pods
        create_swept_fin("wk_crest_center", [(-0.14, 0.0), (0.11, -0.01), (0.04, 0.065), (-0.16, 0.085)], 0.052, bevel=0.008, loc=(0, 0.0, 1.83 * sh), mat=m_orange),
        create_cyl("wk_ear_l", 0.045, 0.040, 0.05, 12, (-0.145, 0.0, 1.695 * sh), (0, math.pi * 0.5, 0), mat=m_titanium),
        create_cyl("wk_ear_r", 0.045, 0.040, 0.05, 12, (0.145, 0.0, 1.695 * sh), (0, math.pi * 0.5, 0), mat=m_titanium),
        # Massive layered angular-domed shoulder pauldrons (dark inner mount + layered orange outer armor + top flange)
        create_loft(
            "wk_paul_base_l",
            [(-0.10, 0.13, 0.17, 0.0, 3.2), (0.0, 0.16, 0.20, 0.0, 3.4), (0.09, 0.12, 0.15, 0.0, 3.0)],
            segs=16, loc=(-0.38 * sw, 0.0, 1.45 * sh), rot=(0, 0.28, 0), mat=m_dark
        ),
        create_loft(
            "wk_paul_base_r",
            [(-0.10, 0.13, 0.17, 0.0, 3.2), (0.0, 0.16, 0.20, 0.0, 3.4), (0.09, 0.12, 0.15, 0.0, 3.0)],
            segs=16, loc=(0.38 * sw, 0.0, 1.45 * sh), rot=(0, -0.28, 0), mat=m_dark
        ),
        create_loft(
            "wk_paul_shell_l",
            [
                (-0.10, 0.14, 0.18, 0.0, 3.4),
                (0.0, 0.17, 0.21, 0.0, 3.6),
                (0.09, 0.13, 0.17, 0.0, 3.2),
                (0.14, 0.07, 0.11, 0.0, 2.8),
            ],
            segs=16, loc=(-0.43 * sw, 0.0, 1.48 * sh), rot=(0, 0.38, 0), mat=m_orange
        ),
        create_loft(
            "wk_paul_shell_r",
            [
                (-0.10, 0.14, 0.18, 0.0, 3.4),
                (0.0, 0.17, 0.21, 0.0, 3.6),
                (0.09, 0.13, 0.17, 0.0, 3.2),
                (0.14, 0.07, 0.11, 0.0, 2.8),
            ],
            segs=16, loc=(0.43 * sw, 0.0, 1.48 * sh), rot=(0, -0.38, 0), mat=m_orange
        ),
        # Upper beveled shoulder flange plates for sharp hard-surface silhouette
        create_swept_fin("wk_paul_flange_l", [(-0.14, 0.0), (0.14, 0.0), (0.10, 0.075), (-0.12, 0.085)], 0.042, bevel=0.006, loc=(-0.38 * sw, 0.0, 1.56 * sh), rot=(0, -0.35, 0), mat=m_titanium),
        create_swept_fin("wk_paul_flange_r", [(-0.14, 0.0), (0.14, 0.0), (0.10, 0.075), (-0.12, 0.085)], 0.042, bevel=0.006, loc=(0.38 * sw, 0.0, 1.56 * sh), rot=(0, 0.35, 0), mat=m_titanium),
        # Pauldron glowing edge strips
        create_capsule("wk_paul_glow_l", 0.014, 0.014, 0.16, segs=8, loc=(-0.54 * sw, 0.06, 1.47 * sh), rot=(math.pi * 0.5, 0, 0.25), mat=m_orange_glow),
        create_capsule("wk_paul_glow_r", 0.014, 0.014, 0.16, segs=8, loc=(0.54 * sw, 0.06, 1.47 * sh), rot=(math.pi * 0.5, 0, -0.25), mat=m_orange_glow),
        # Heavy armored rear collar shield
        create_loft(
            "wk_collar_guard",
            [
                (1.46 * sh, 0.24 * sw, 0.15, -0.06, 2.8),
                (1.58 * sh, 0.22 * sw, 0.14, -0.09, 2.8),
            ],
            segs=18, mat=m_gunmetal
        ),
        # Heavy twin-cell reactor backpack + exhaust stacks + curved power cables
        create_loft(
            "wk_pack",
            [
                (1.06 * sh, 0.19 * sw, 0.12, -0.24, 3.0),
                (1.26 * sh, 0.22 * sw, 0.14, -0.26, 3.2),
                (1.46 * sh, 0.18 * sw, 0.11, -0.24, 2.8),
            ],
            segs=18, mat=m_dark
        ),
        create_capsule("wk_pack_core", 0.058, 0.058, 0.24 * sh, segs=14, loc=(0, -0.37, 1.28 * sh), mat=m_orange_glow),
        create_cyl("wk_exh_l", 0.048, 0.036, 0.24, 12, (-0.15 * sw, -0.28, 1.54 * sh), (-0.28, -0.14, 0), mat=m_titanium),
        create_cyl("wk_exh_r", 0.048, 0.036, 0.24, 12, (0.15 * sw, -0.28, 1.54 * sh), (-0.28, 0.14, 0), mat=m_titanium),
        create_cable("wk_cable_l", [(-0.16 * sw, -0.24, 1.46 * sh), (-0.24 * sw, -0.16, 1.56 * sh), (-0.20 * sw, 0.02, 1.50 * sh)], 0.018, mat=m_chrome),
        create_cable("wk_cable_r", [(0.16 * sw, -0.24, 1.46 * sh), (0.24 * sw, -0.16, 1.56 * sh), (0.20 * sw, 0.02, 1.50 * sh)], 0.018, mat=m_chrome),
        # Heavy forearm shield plates
        create_capsule("wk_bracer_l", 0.068 * sw, 0.075 * sw, 0.18 * sh, segs=12, loc=(-0.41 * sw, 0.05, 1.02 * sh), rot=(0.75, -0.12, 0), mat=m_orange),
        create_capsule("wk_bracer_r", 0.068 * sw, 0.075 * sw, 0.18 * sh, segs=12, loc=(0.41 * sw, 0.05, 1.02 * sh), rot=(0.75, 0.12, 0), mat=m_orange),
    ])
    r1 = join_parts_centered(wk_parts, "Runner_Wuschelkopf", ground_min_z=True)
    r1.location = (0.0, 0.0, 0.0)

    # =========================================================================
    # 2. OSPEN — Sleek Aerodynamic Speedster (Velocidad Extrema)
    # =========================================================================
    sw, sh = 0.88, 1.02
    os_parts, os_j = build_sculpted_base(
        "os", sw, sh, m_silver, m_gunmetal, m_cyan, m_cyan_glow,
        stance_w=0.17, arm_spread=0.96, chest_bulk=0.95
    )
    # Streamlined Teardrop Aero Helmet + Wrap-Around Cyan Visor + Swept Aero Crest
    os_parts.extend([
        create_loft(
            "os_helm",
            [
                (1.56 * sh, 0.088, 0.115, 0.018, 2.2),
                (1.64 * sh, 0.116, 0.155, 0.012, 2.2),
                (1.73 * sh, 0.122, 0.172, -0.014, 2.1),
                (1.81 * sh, 0.098, 0.148, -0.036, 2.0),
                (1.86 * sh, 0.052, 0.085, -0.048, 2.0),
            ],
            segs=22, mat=m_silver
        ),
        create_visor_wrap("os_visor_glass", 0.124, 0.160, 0.078, arc_deg=168, thickness=0.016, loc=(0, 0.014, 1.70 * sh), mat=m_visor_glass),
        create_visor_wrap("os_visor_glow", 0.128, 0.165, 0.032, arc_deg=155, thickness=0.012, loc=(0, 0.018, 1.705 * sh), mat=m_cyan_glow),
        # Swept-back cranial aero fin
        create_swept_fin("os_helm_fin", [(-0.18, -0.02), (0.06, 0.0), (-0.02, 0.09), (-0.26, 0.12)], 0.022, bevel=0.005, loc=(0, -0.02, 1.81 * sh), mat=m_cyan),
        create_swept_fin("os_helm_fin_glow", [(-0.20, 0.01), (-0.02, 0.02), (-0.05, 0.06), (-0.24, 0.08)], 0.026, bevel=0.003, loc=(0, -0.02, 1.82 * sh), mat=m_cyan_glow),
        # Sleek swept aerodynamic shoulder cowls
        create_swept_fin("os_sh_cowl_l", [(-0.18, -0.04), (0.10, -0.02), (0.06, 0.06), (-0.22, 0.10)], 0.075, bevel=0.014, loc=(-0.29 * sw, -0.02, 1.46 * sh), rot=(0.15, 0.35, -0.18), mat=m_cyan),
        create_swept_fin("os_sh_cowl_r", [(-0.18, -0.04), (0.10, -0.02), (0.06, 0.06), (-0.22, 0.10)], 0.075, bevel=0.014, loc=(0.29 * sw, -0.02, 1.46 * sh), rot=(0.15, -0.35, 0.18), mat=m_cyan),
        # Rear propulsion pack + twin turbine thruster bells + swept delta aero wings
        create_loft(
            "os_jetpack",
            [
                (1.12 * sh, 0.11, 0.08, -0.18, 2.4),
                (1.30 * sh, 0.16, 0.11, -0.21, 2.5),
                (1.44 * sh, 0.12, 0.08, -0.19, 2.2),
            ],
            segs=18, mat=m_gunmetal
        ),
        create_cyl("os_nozzle_l", 0.055, 0.036, 0.18, 14, (-0.11, -0.25, 1.18 * sh), (0.32, -0.12, 0), mat=m_titanium),
        create_cyl("os_nozzle_r", 0.055, 0.036, 0.18, 14, (0.11, -0.25, 1.18 * sh), (0.32, 0.12, 0), mat=m_titanium),
        create_torus("os_noz_glow_l", 0.044, 0.012, major_segs=16, minor_segs=8, loc=(-0.12, -0.28, 1.10 * sh), rot=(0.32, -0.12, 0), mat=m_cyan_glow),
        create_torus("os_noz_glow_r", 0.044, 0.012, major_segs=16, minor_segs=8, loc=(0.12, -0.28, 1.10 * sh), rot=(0.32, 0.12, 0), mat=m_cyan_glow),
        # Swept-back delta jet wings (left & right) with glowing cyan leading edges
        create_swept_fin("os_wing_l", [(0.0, 0.0), (-0.34, 0.12), (-0.48, 0.28), (-0.18, 0.22)], 0.030, bevel=0.006, loc=(-0.22, -0.18, 1.34 * sh), rot=(0.0, -0.45, -0.35), mat=m_cyan),
        create_swept_fin("os_wing_r", [(0.0, 0.0), (-0.34, 0.12), (-0.48, 0.28), (-0.18, 0.22)], 0.030, bevel=0.006, loc=(0.22, -0.18, 1.34 * sh), rot=(0.0, 0.45, 0.35), mat=m_cyan),
        create_swept_fin("os_wing_glow_l", [(-0.04, 0.02), (-0.36, 0.15), (-0.46, 0.25), (-0.16, 0.14)], 0.036, bevel=0.004, loc=(-0.23, -0.19, 1.35 * sh), rot=(0.0, -0.45, -0.35), mat=m_cyan_glow),
        create_swept_fin("os_wing_glow_r", [(-0.04, 0.02), (-0.36, 0.15), (-0.46, 0.25), (-0.16, 0.14)], 0.036, bevel=0.004, loc=(0.23, -0.19, 1.35 * sh), rot=(0.0, 0.45, 0.35), mat=m_cyan_glow),
        # Ankle hover-thruster cones + glowing hover rings on boots
        create_cyl("os_heel_thr_l", 0.042, 0.026, 0.14, 12, (-0.17 * sw, -0.09, 0.14 * sh), (0.62, 0, 0), mat=m_titanium),
        create_cyl("os_heel_thr_r", 0.042, 0.026, 0.14, 12, (0.17 * sw, -0.15, 0.14 * sh), (0.62, 0, 0), mat=m_titanium),
        create_sphere("os_heel_glow_l", 0.032, segs=12, rings=8, loc=(-0.17 * sw, -0.13, 0.09 * sh), mat=m_cyan_glow),
        create_sphere("os_heel_glow_r", 0.032, segs=12, rings=8, loc=(0.17 * sw, -0.19, 0.09 * sh), mat=m_cyan_glow),
        # Forearm aero speed-fins
        create_swept_fin("os_arm_fin_l", [(-0.10, -0.02), (0.08, 0.0), (0.04, 0.04), (-0.12, 0.03)], 0.018, bevel=0.004, loc=(-0.36 * sw, 0.04, 1.02 * sh), rot=(0.70, 0, -0.20), mat=m_cyan_glow),
        create_swept_fin("os_arm_fin_r", [(-0.10, -0.02), (0.08, 0.0), (0.04, 0.04), (-0.12, 0.03)], 0.018, bevel=0.004, loc=(0.36 * sw, 0.04, 1.02 * sh), rot=(0.70, 0, 0.20), mat=m_cyan_glow),
    ])
    r2 = join_parts_centered(os_parts, "Runner_Ospen", ground_min_z=True)
    r2.location = (2.5, 0.0, 0.0)

    # =========================================================================
    # 3. CRISNOW — Precision Sharpshooter (Precisión Letal)
    # =========================================================================
    sw, sh = 0.96, 1.03
    cr_parts, cr_j = build_sculpted_base(
        "cr", sw, sh, m_slate, m_dark, m_ice, m_ice_glow,
        stance_w=0.18, arm_spread=1.0, chest_bulk=0.98
    )
    # Precision Recon Helmet + Asymmetric Multi-Lens Targeting Optics + Comms Antenna
    cr_parts.extend([
        create_loft(
            "cr_helm",
            [
                (1.56 * sh, 0.094, 0.114, 0.012, 2.4),
                (1.65 * sh, 0.124, 0.146, 0.010, 2.4),
                (1.74 * sh, 0.128, 0.152, 0.002, 2.3),
                (1.82 * sh, 0.102, 0.126, -0.006, 2.1),
                (1.87 * sh, 0.056, 0.070, -0.010, 2.0),
            ],
            segs=22, mat=m_slate
        ),
        create_visor_wrap("cr_visor_glass", 0.130, 0.150, 0.060, arc_deg=144, thickness=0.016, loc=(0, 0.012, 1.70 * sh), mat=m_visor_glass),
        create_visor_wrap("cr_visor_slit", 0.134, 0.154, 0.022, arc_deg=130, thickness=0.010, loc=(0, 0.015, 1.702 * sh), mat=m_ice_glow),
        # Asymmetric precision targeting monocle / optic scope over right eye
        create_cyl("cr_eye_scope", 0.036, 0.032, 0.095, 14, (0.058, 0.152, 1.71 * sh), (math.pi * 0.5, 0, -0.14), mat=m_titanium),
        create_cyl("cr_eye_lens", 0.024, 0.024, 0.020, 14, (0.064, 0.198, 1.71 * sh), (math.pi * 0.5, 0, -0.14), mat=m_ice_glow),
        create_torus("cr_eye_ring", 0.034, 0.007, major_segs=16, minor_segs=6, loc=(0.062, 0.188, 1.71 * sh), rot=(math.pi * 0.5, 0, -0.14), mat=m_ice),
        # Comms antenna on right temple
        create_cyl("cr_ant_base", 0.022, 0.018, 0.06, 10, (0.125, -0.02, 1.72 * sh), (0, 0.12, 0), mat=m_titanium),
        create_cyl("cr_ant_rod", 0.009, 0.004, 0.34, 8, (0.135, -0.05, 1.90 * sh), (-0.18, 0.08, 0), mat=m_chrome),
        create_sphere("cr_ant_tip", 0.013, segs=10, rings=8, loc=(0.148, -0.08, 2.06 * sh), mat=m_ice_glow),
        # Asymmetric shoulders: layered tactical pauldron on left, elevated optic sensor pod on right
        create_loft(
            "cr_paul_l",
            [
                (-0.08, 0.11, 0.14, 0.0, 2.8),
                (0.0, 0.13, 0.16, 0.0, 3.0),
                (0.08, 0.09, 0.12, 0.0, 2.6),
            ],
            segs=16, loc=(-0.34 * sw, 0.0, 1.46 * sh), rot=(0, 0.28, 0), mat=m_ice
        ),
        create_capsule("cr_pod_arm", 0.024, 0.024, 0.16, segs=10, loc=(0.24 * sw, -0.04, 1.50 * sh), rot=(0.25, -0.45, 0), mat=m_titanium),
        create_capsule("cr_optic_pod", 0.056, 0.048, 0.18, segs=14, loc=(0.31 * sw, 0.04, 1.57 * sh), rot=(math.pi * 0.5, 0, 0), mat=m_dark),
        create_cyl("cr_pod_lens", 0.036, 0.036, 0.024, 14, (0.31 * sw, 0.145, 1.57 * sh), (math.pi * 0.5, 0, 0), mat=m_ice_glow),
        # Diagonal tactical bandolier strap with 3 energy cells across chest
        create_cable("cr_bandolier", [(-0.22 * sw, 0.10, 1.44 * sh), (0.0, 0.19, 1.24 * sh), (0.20 * sw, 0.12, 1.02 * sh)], 0.020, mat=m_dark),
        create_capsule("cr_cell_1", 0.016, 0.016, 0.055, segs=10, loc=(-0.12 * sw, 0.165, 1.35 * sh), rot=(0, 0.72, 0), mat=m_ice_glow),
        create_capsule("cr_cell_2", 0.016, 0.016, 0.055, segs=10, loc=(0.06 * sw, 0.185, 1.18 * sh), rot=(0, 0.72, 0), mat=m_ice_glow),
        # Sculpted split tactical coat / armored trench-skirt trailing around hips & thighs
        create_swept_fin("cr_coat_back_l", [(-0.12, 0.0), (-0.16, -0.32), (-0.24, -0.52), (-0.04, -0.44), (-0.02, 0.0)], 0.045, bevel=0.008, loc=(-0.10 * sw, -0.02, 0.96 * sh), rot=(0, 0.14, 0.22), mat=m_coat),
        create_swept_fin("cr_coat_back_r", [(-0.12, 0.0), (-0.16, -0.32), (-0.24, -0.52), (-0.04, -0.44), (-0.02, 0.0)], 0.045, bevel=0.008, loc=(0.10 * sw, -0.02, 0.96 * sh), rot=(0, -0.14, -0.22), mat=m_coat),
        create_swept_fin("cr_coat_side_l", [(-0.14, 0.0), (-0.18, -0.40), (0.04, -0.34), (0.06, 0.0)], 0.028, bevel=0.006, loc=(-0.21 * sw, -0.01, 0.96 * sh), rot=(0, 0.12, 0.08), mat=m_ice),
        create_swept_fin("cr_coat_side_r", [(-0.14, 0.0), (-0.18, -0.40), (0.04, -0.34), (0.06, 0.0)], 0.028, bevel=0.006, loc=(0.21 * sw, -0.01, 0.96 * sh), rot=(0, -0.12, -0.08), mat=m_ice),
        # Back stabilizer pack + twin sleek vertical stabilizer fins
        create_loft(
            "cr_pack",
            [
                (1.10 * sh, 0.13, 0.09, -0.19, 2.8),
                (1.36 * sh, 0.15, 0.10, -0.20, 2.8),
                (1.44 * sh, 0.11, 0.08, -0.18, 2.4),
            ],
            segs=16, mat=m_dark
        ),
        create_swept_fin("cr_stab_l", [(0.0, 0.0), (-0.16, 0.08), (-0.28, 0.34), (-0.10, 0.28)], 0.024, bevel=0.005, loc=(-0.12, -0.22, 1.36 * sh), rot=(0, -0.18, -0.15), mat=m_titanium),
        create_swept_fin("cr_stab_r", [(0.0, 0.0), (-0.16, 0.08), (-0.28, 0.34), (-0.10, 0.28)], 0.024, bevel=0.005, loc=(0.12, -0.22, 1.36 * sh), rot=(0, 0.18, 0.15), mat=m_titanium),
        create_swept_fin("cr_stab_glow_l", [(-0.04, 0.04), (-0.18, 0.12), (-0.24, 0.28), (-0.12, 0.22)], 0.028, bevel=0.003, loc=(-0.12, -0.22, 1.36 * sh), rot=(0, -0.18, -0.15), mat=m_ice_glow),
        create_swept_fin("cr_stab_glow_r", [(-0.04, 0.04), (-0.18, 0.12), (-0.24, 0.28), (-0.12, 0.22)], 0.028, bevel=0.003, loc=(0.12, -0.22, 1.36 * sh), rot=(0, 0.18, 0.15), mat=m_ice_glow),
        # Right forearm rail-stabilizer bracer
        create_capsule("cr_bracer_r", 0.062 * sw, 0.068 * sw, 0.22 * sh, segs=12, loc=(0.35 * sw, 0.06, 1.02 * sh), rot=(0.76, 0.14, 0), mat=m_ice),
        create_capsule("cr_bracer_glow", 0.014, 0.014, 0.18 * sh, segs=8, loc=(0.41 * sw, 0.08, 1.01 * sh), rot=(0.76, 0.14, 0), mat=m_ice_glow),
    ])
    r3 = join_parts_centered(cr_parts, "Runner_Crisnow", ground_min_z=True)
    r3.location = (5.0, 0.0, 0.0)

    # =========================================================================
    # 4. NOCODE — Agile Trickster / Techno-Runner (Fortuna Caótica)
    # =========================================================================
    sw, sh = 0.94, 1.01
    nc_parts, nc_j = build_sculpted_base(
        "nc", sw, sh, m_dark, m_indigo, m_violet, m_violet_glow,
        stance_w=0.18, arm_spread=1.02, chest_bulk=0.96
    )
    # Sculpted Tech-Hood / Open-Front Draped Cowl + Dark Cyber Mask + Twin Slanted Violet Eyes
    nc_parts.extend([
        # Inner dark sculpted obsidian mask (slightly forward so it sits cleanly inside the open cowl)
        create_loft(
            "nc_mask",
            [
                (1.57 * sh, 0.092, 0.115, 0.022, 2.2),
                (1.66 * sh, 0.118, 0.144, 0.020, 2.2),
                (1.75 * sh, 0.120, 0.146, 0.012, 2.1),
                (1.82 * sh, 0.094, 0.116, 0.002, 2.0),
            ],
            segs=20, mat=m_visor_glass
        ),
        # Twin glowing slanted cyber-visor eyes + lower mask glowing breather slit
        create_capsule("nc_eye_l", 0.016, 0.013, 0.064, segs=10, loc=(-0.048, 0.156, 1.708 * sh), rot=(0, math.pi * 0.5 + 0.24, -0.26), mat=m_violet_glow),
        create_capsule("nc_eye_r", 0.016, 0.013, 0.064, segs=10, loc=(0.048, 0.156, 1.708 * sh), rot=(0, math.pi * 0.5 - 0.24, 0.26), mat=m_violet_glow),
        create_capsule("nc_mouth_glow", 0.009, 0.009, 0.052, segs=8, loc=(0.0, 0.152, 1.625 * sh), rot=(0, math.pi * 0.5, 0), mat=m_gold_glow),
        # Open-front sculpted cowl hood (wraps 225 deg around back & sides, leaving front face completely open!)
        create_visor_wrap("nc_hood_sides", 0.158, 0.168, 0.27 * sh, arc_deg=225, thickness=0.032, segs=22, loc=(0, -0.010, 1.70 * sh), rot=(0, 0, math.pi), mat=m_violet),
        # Sculpted upper hood crown / pointed forward overhang shadowing the brow
        create_loft(
            "nc_hood_crown",
            [
                (1.78 * sh, 0.154, 0.172, -0.008, 2.3),
                (1.85 * sh, 0.125, 0.158, -0.018, 2.2),
                (1.91 * sh, 0.065, 0.110, -0.042, 2.0),
            ],
            segs=20, mat=m_violet
        ),
        # Glowing gold arch trim framing the open hood brow
        create_visor_wrap("nc_hood_trim", 0.160, 0.172, 0.020, arc_deg=140, thickness=0.016, loc=(0, 0.002, 1.80 * sh), rot=(-0.20, 0, 0), mat=m_gold_glow),
        # Sculpted asymmetric tech-scarf / collar mantle
        create_torus("nc_scarf", 0.175 * sw, 0.046 * sw, major_segs=22, minor_segs=10, loc=(0, -0.01, 1.49 * sh), rot=(0.20, 0.10, 0), mat=m_violet),
        create_swept_fin("nc_scarf_tail", [(-0.08, 0.0), (-0.18, -0.26), (-0.28, -0.46), (-0.12, -0.40), (-0.02, -0.08)], 0.032, bevel=0.008, loc=(-0.14, -0.14, 1.44 * sh), rot=(0.10, 0.22, 0.25), mat=m_violet),
        # Asymmetrical shoulders: sculpted violet/gold pauldron on left, cyber-cables & gold emitter ring on right
        create_loft(
            "nc_paul_l",
            [
                (-0.07, 0.10, 0.13, 0.0, 2.6),
                (0.0, 0.125, 0.155, 0.0, 2.8),
                (0.08, 0.085, 0.11, 0.0, 2.4),
            ],
            segs=16, loc=(-0.33 * sw, 0.0, 1.46 * sh), rot=(0, 0.30, 0), mat=m_violet
        ),
        create_torus("nc_paul_ring_r", 0.088 * sw, 0.014 * sw, major_segs=18, minor_segs=8, loc=(0.31 * sw, 0.0, 1.45 * sh), rot=(0, -0.65, 0), mat=m_gold_glow),
        # Glowing cyber-conduit cables across right shoulder & forearm
        create_cable("nc_cable_1", [(0.16 * sw, -0.16, 1.42 * sh), (0.30 * sw, -0.08, 1.46 * sh), (0.35 * sw, -0.04, 1.24 * sh)], 0.014, mat=m_violet_glow),
        # Holographic tech wrist projector ring on left forearm
        create_torus("nc_wrist_holo", 0.092 * sw, 0.012, major_segs=20, minor_segs=8, loc=(-0.33 * sw, 0.10, 0.98 * sh), rot=(0.82, 0.15, 0), mat=m_gold_glow),
        # Floating Golden-Violet Fortune Halo behind shoulders (tilted ring + 4 glowing diamond nodes)
        create_torus("nc_halo_outer", 0.29, 0.016, major_segs=32, minor_segs=10, loc=(0, -0.25, 1.62 * sh), rot=(math.pi * 0.5 - 0.16, 0.12, 0), mat=m_gold_glow),
        create_torus("nc_halo_inner", 0.22, 0.010, major_segs=28, minor_segs=8, loc=(0, -0.24, 1.62 * sh), rot=(math.pi * 0.5 - 0.16, 0.12, 0), mat=m_violet_glow),
        # 4 floating diamond nodes around the fortune halo
        create_sphere("nc_node_t", 0.036, scale=(0.8, 0.5, 1.4), segs=6, rings=4, loc=(-0.03, -0.28, 1.91 * sh), mat=m_gold_glow, smooth=False),
        create_sphere("nc_node_b", 0.036, scale=(0.8, 0.5, 1.4), segs=6, rings=4, loc=(0.03, -0.22, 1.33 * sh), mat=m_gold_glow, smooth=False),
        create_sphere("nc_node_l", 0.036, scale=(1.4, 0.5, 0.8), segs=6, rings=4, loc=(-0.29, -0.25, 1.65 * sh), mat=m_violet_glow, smooth=False),
        create_sphere("nc_node_r", 0.036, scale=(1.4, 0.5, 0.8), segs=6, rings=4, loc=(0.29, -0.25, 1.59 * sh), mat=m_violet_glow, smooth=False),
        # Gold fortune belt emblem + asymmetrical hip tech-sash
        create_sphere("nc_buckle", 0.044, scale=(1.2, 0.55, 1.0), segs=8, rings=6, loc=(0, 0.145 * sw, 0.99 * sh), mat=m_gold_glow, smooth=False),
        create_swept_fin("nc_hip_sash", [(-0.08, 0.0), (-0.14, -0.36), (0.06, -0.44), (0.10, 0.0)], 0.026, bevel=0.006, loc=(0.20 * sw, 0.02, 0.96 * sh), rot=(0, -0.14, -0.18), mat=m_violet),
        # Glowing violet energy strips along outer shins
        create_capsule("nc_leg_glow_l", 0.012, 0.012, 0.28 * sh, segs=8, loc=(-0.235 * sw, 0.03, 0.34 * sh), rot=(-0.10, 0, 0), mat=m_violet_glow),
        create_capsule("nc_leg_glow_r", 0.012, 0.012, 0.28 * sh, segs=8, loc=(0.235 * sw, -0.02, 0.34 * sh), rot=(-0.10, 0, 0), mat=m_violet_glow),
    ])
    r4 = join_parts_centered(nc_parts, "Runner_NoCode", ground_min_z=True)
    r4.location = (7.5, 0.0, 0.0)

    export_glb("runners.glb")


def build_portal():
    clear_scene()
    m_frame = make_mat("PortalFrame", (0.14, 0.16, 0.22), metallic=0.84, roughness=0.34)
    m_trim = make_mat("PortalTrim", (0.30, 0.34, 0.42), metallic=0.76, roughness=0.38)
    m_glow = make_mat("PortalNodeGlow", (0.15, 0.90, 1.0), metallic=0.1, roughness=0.2, emission=(0.18, 0.92, 1.0), emission_strength=2.2)

    parts = [
        create_box("p_base", (5.2, 1.3, 0.42), (0, 0, 0.21), bevel=0.06, mat=m_frame),
        create_box("p_col_l", (0.78, 0.95, 5.2), (-2.15, 0, 2.8), bevel=0.08, mat=m_frame),
        create_box("p_col_r", (0.78, 0.95, 5.2), (2.15, 0, 2.8), bevel=0.08, mat=m_frame),
        create_box("p_top", (5.4, 1.05, 0.85), (0, 0, 5.55), bevel=0.08, mat=m_trim),
        create_box("p_diag_l", (0.55, 0.85, 1.35), (-1.75, 0, 5.05), (0, -0.62, 0), bevel=0.06, mat=m_trim),
        create_box("p_diag_r", (0.55, 0.85, 1.35), (1.75, 0, 5.05), (0, 0.62, 0), bevel=0.06, mat=m_trim),
        create_box("p_em_l", (0.16, 0.28, 4.2), (-1.72, 0, 2.75), bevel=0.02, mat=m_glow),
        create_box("p_em_r", (0.16, 0.28, 4.2), (1.72, 0, 2.75), bevel=0.02, mat=m_glow),
        create_box("p_em_t", (3.2, 0.28, 0.16), (0, 0, 5.10), bevel=0.02, mat=m_glow),
    ]
    join_parts(parts, "Portal_Arch", ground_min_z=True)
    export_glb("portal.glb")


if __name__ == "__main__":
    import sys
    if "--only-runners" in sys.argv:
        build_runners()
    elif "--only-weapons" in sys.argv:
        build_weapons()
    elif "--only-enemies" in sys.argv:
        build_enemies()
    else:
        build_weapons()
        build_enemies()
        build_runners()
        build_portal()

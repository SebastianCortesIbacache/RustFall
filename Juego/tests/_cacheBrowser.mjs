import {chromium} from 'playwright-core';
import {existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';

export async function launch(){
  process.chdir(fileURLToPath(new URL('..',import.meta.url)));
  const executablePath=[process.env.CHROME,
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    '/usr/bin/chromium','/usr/bin/google-chrome',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
  ].find(x=>x&&existsSync(x));
  if(!executablePath)throw new Error('Indica la ruta del navegador en CHROME.');
  return chromium.launch({executablePath,headless:true,timeout:90000,
    args:['--disable-gpu-shader-disk-cache','--enable-webgl','--ignore-gpu-blocklist','--enable-unsafe-swiftshader',
    '--disable-background-networking','--disable-crash-reporter','--disable-breakpad','--disable-component-update','--disable-sync']});
}

export function inspectPage(page,offline=false){
  const errors=[];
  const fail=message=>{
    console.error(String(message).slice(0,550));errors.push(String(message).slice(0,240));process.exitCode=1;
  };
  page.on('pageerror',err=>fail(err.stack||err));
  page.on('console',msg=>{
    if(msg.type()==='error')fail(msg.text());
    else if(msg.type()==='warning'&&!msg.text().includes('warning X4122'))console.warn(msg.text().slice(0,280));
  });
  page.on('request',r=>{if(offline&&/^https?:/.test(r.url()))fail(r.url())});
  page.on('response',r=>{if(r.status()>=400)fail(r.status()+' '+r.url())});
  page.on('requestfailed',r=>{
    if(r.failure()?.errorText!=='net::ERR_ABORTED')fail(r.url()+' '+r.failure()?.errorText);
  });
  return errors;
}

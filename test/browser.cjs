const assert=require('node:assert/strict');
const {readFile,mkdtemp,readdir,rm}=require('node:fs/promises');
const {createServer}=require('node:http');
const {join,resolve,extname}=require('node:path');
const {tmpdir}=require('node:os');
const {execFileSync}=require('node:child_process');
const {chromium}=require('playwright');
const root=resolve(__dirname,'../dist');
const packagesRoot=resolve(__dirname,'../artifacts');
const tag=slug=>'moss-'+slug;
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml'};
(async()=>{
 const {components}=await import('../scripts/catalog.mjs');
 const installed=await mkdtemp(join(tmpdir(),'moss-install-'));
 let browser,server;
 try{
  const names=(await readdir(packagesRoot)).filter(f=>f.endsWith('.tgz'));
  assert.equal(names.length,9,'run npm run pack before browser checks');
  execFileSync('npm',['install','--offline','--ignore-scripts','--no-audit','--no-fund',...names.map(n=>join(packagesRoot,n))],{cwd:installed,env:{...process.env,npm_config_cache:join(installed,'cache')},stdio:'pipe'});
  server=createServer(async(req,res)=>{
    const url=new URL(req.url,'http://localhost');
    if(url.pathname.startsWith('/test-install/')){
      const slug=url.pathname.split('/')[2];
      if(slug!=='umbrella'&&!components.includes(slug)){res.writeHead(404).end();return;}
      const p=slug==='umbrella'?'moss-circuit-ui':'moss-circuit-ui-'+slug;
      const main=slug==='umbrella'?'moss-circuit-ui':slug;
      res.setHeader('Content-Type',mime['.html']);res.end('<!doctype html><script type="module" src="/installed/@brajesh31-dev/'+p+'/'+main+'.js"></script>');
      return;
    }
    const mount=url.pathname.startsWith('/installed/')?join(installed,'node_modules'):root;
    let pathname=decodeURIComponent(url.pathname.replace(/^\/installed\//,'/'));
    if(pathname.endsWith('/'))pathname+='index.html';
    const file=resolve(mount,'.'+pathname);
    if(!file.startsWith(mount+'/')){res.writeHead(403).end();return;}
    try{
      const data=await readFile(file);res.setHeader('Content-Type',mime[extname(file)]??'text/plain; charset=utf-8');res.end(data);
    }catch{res.writeHead(404).end();}
  });
  await new Promise(r=>server.listen(0,'127.0.0.1',r));
  const host='http://127.0.0.1:'+server.address().port;
  browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
  const desktop=await browser.newContext({viewport:{width:1440,height:960}});
  const page=await desktop.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto(host+'/');await page.waitForFunction(()=>customElements.get('moss-peat-pressure'));
  assert.equal(await page.locator('.panel').count(),8);
  assert.ok(await page.locator('.intro img').evaluate(im=>im.naturalWidth>0));
  await page.evaluate(()=>document.addEventListener('moss-change',e=>{(window.events??=[]).push(e.detail);}));

  const dew=page.locator('moss-dew-fader');
  await dew.locator('input').focus();
  await dew.evaluate(el=>{
    window.dewFrames=[];
    el.addEventListener('moss-change',()=>{
      const root=el.shadowRoot;
      const step=()=>{window.dewFrames.push(['.weight','.pool'].map(n=>{const m=new DOMMatrix(getComputedStyle(root.querySelector(n)).transform);return [m.e,m.a];}));if(window.dewFrames.length<24)requestAnimationFrame(step);};step();
    },{once:true});
  });
  await page.keyboard.press('End');
  assert.equal(await dew.locator('output').textContent(),'100%');
  await page.waitForFunction(()=>window.dewFrames?.length===24);
  const frames=await page.evaluate(()=>window.dewFrames);
  assert.ok(frames.some(([[drop],[,pool]])=>drop>15&&drop<141&&pool<.76),'drop moves while pool remains behind it');
  await page.waitForFunction(()=>new DOMMatrix(getComputedStyle(document.querySelector('moss-dew-fader').shadowRoot.querySelector('.weight')).transform).e===143);

  const bark=page.locator('moss-bark-toggle');await bark.getByRole('button',{name:'Close bark latch'}).focus();await page.keyboard.press('Space');
  assert.equal(await bark.locator('output').textContent(),'CLOSED / AWAKE');
  await page.waitForFunction(()=>getComputedStyle(document.querySelector('moss-bark-toggle').shadowRoot.querySelector('.contact')).fill==='rgb(206, 230, 154)');

  const matrix=page.locator('moss-mycelium-matrix');
  for(const name of ['Fern','Oak','Pine']){await matrix.getByRole('button',{name}).focus();await page.keyboard.press('Space');}
  assert.deepEqual(await matrix.evaluate(el=>el.branches),['fern','oak','pine']);
  assert.equal(await matrix.locator('.network.lit').count(),3);
  await matrix.getByRole('button',{name:'Oak'}).focus();await page.keyboard.press('Enter');
  assert.equal(await matrix.locator('.network.lit').count(),2);
  assert.equal(await matrix.locator('.network[data-branch="fern"]').evaluate(p=>p.classList.contains('lit')),true);

  const canopy=page.locator('moss-canopy-shutter');await canopy.locator('input').focus();await page.keyboard.press('End');
  assert.equal(await canopy.locator('output').textContent(),'100%');
  const delay=await canopy.evaluate(el=>[...el.shadowRoot.querySelectorAll('.slat')].map(x=>parseFloat(getComputedStyle(x).transitionDelay)));
  assert.deepEqual(delay,[0,.036,.072,.108]);

  const spores=page.locator('moss-spore-sifter');
  await spores.locator('select').focus();await page.keyboard.press('End');
  assert.equal(await spores.locator('output').textContent(),'Coarse mesh');assert.equal(await spores.locator('.seed').first().evaluate(el=>getComputedStyle(el).animationName),'drop');

  const fern=page.locator('moss-fern-ratchet');await fern.getByRole('button',{name:'Unfold one'}).focus();
  await page.keyboard.press('Space');await page.keyboard.press('Space');await page.keyboard.press('Space');
  assert.equal(await fern.locator('.frond.open').count(),5);
  assert.equal(await fern.getByRole('button',{name:'Unfold one'}).isDisabled(),true);
  await fern.getByRole('button',{name:'Fold one',exact:true}).focus();await page.keyboard.press('Enter');
  assert.equal(await fern.locator('output').textContent(),'4 / 5 unfolded');

  const lichen=page.locator('moss-lichen-selector');await lichen.locator('select').focus();await page.keyboard.press('End');
  assert.equal(await lichen.locator('output').textContent(),'Cup / 03');assert.equal(await lichen.locator('.patch.cup').evaluate(p=>p.classList.contains('active')),true);

  const pressure=page.locator('moss-peat-pressure');
  await pressure.locator('input').focus();await page.keyboard.press('End');assert.equal(await pressure.locator('output').textContent(),'100%');
  await pressure.evaluate(el=>{el.pressure=0;});await page.waitForFunction(()=>parseFloat(document.querySelector('moss-peat-pressure').shadowRoot.querySelector('figure').style.getPropertyValue('--travel'))===0);
  const stage=pressure.locator('svg');await stage.scrollIntoViewIfNeeded();const b=await stage.boundingBox();
  const dx=b.x+b.width*.5,dy=b.y+b.height*.35,before=await page.evaluate(()=>window.events.filter(x=>Object.hasOwn(x,'pressure')).length);
  await page.mouse.move(dx,dy);await page.mouse.down();await page.mouse.move(dx,dy+b.height*.31,{steps:9});await page.mouse.up();
  const chosen=await pressure.evaluate(el=>el.pressure);assert.ok(chosen>=54&&chosen<=58);
  assert.equal(await page.evaluate(()=>window.events.filter(x=>Object.hasOwn(x,'pressure')).length),before+1,'press drag commits once');
  await page.waitForFunction(t=>parseFloat(document.querySelector('moss-peat-pressure').shadowRoot.querySelector('figure').style.getPropertyValue('--travel'))===t,Number((chosen*.43).toFixed(2)));

  const mobile=await browser.newContext({viewport:{width:390,height:844},reducedMotion:'reduce',isMobile:true,hasTouch:true});
  const phone=await mobile.newPage();phone.on('pageerror',e=>errors.push(e.message));
  for(const slug of ['',...components]){
    const response=await phone.goto(host+'/'+(slug?slug+'/':''));
    assert.equal(response.status(),200);await phone.waitForFunction(t=>customElements.get(t),tag(slug||components[0]));
    assert.equal(await phone.evaluate(()=>document.documentElement.scrollWidth),390,slug+' must fit 390px');
    if(slug)assert.equal(await phone.locator('main '+tag(slug)).count(),1);
  }
  await phone.goto(host+'/peat-pressure/');
  const mobilePressure=phone.locator('moss-peat-pressure');const plate=mobilePressure.locator('svg');await plate.scrollIntoViewIfNeeded();const pb=await plate.boundingBox();
  const mx=Math.round(pb.x+pb.width*.50),my=Math.round(pb.y+pb.height*.35),touch=await phone.context().newCDPSession(phone);
  await touch.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:mx,y:my}]});
  await touch.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:mx,y:my+57}]});
  assert.ok(await mobilePressure.evaluate(el=>el.pressure)>35);
  await touch.send('Input.dispatchTouchEvent',{type:'touchCancel',touchPoints:[]});
  assert.equal(await mobilePressure.evaluate(el=>el.pressure),0,'cancel restores pressure');
  const range=mobilePressure.locator('input');await range.scrollIntoViewIfNeeded();const rb=await range.boundingBox();
  await phone.touchscreen.tap(rb.x+rb.width*.82,rb.y+rb.height*.52);
  const value=await mobilePressure.evaluate(el=>el.pressure);assert.ok(value>65);
  const pose=await mobilePressure.locator('figure').evaluate(f=>parseFloat(f.style.getPropertyValue('--travel')));
  assert.ok(Math.abs(pose-value*.43)<.02,'reduced motion applies the press pose directly');

  for(const slug of [...components,'umbrella']){
    await page.goto(host+'/test-install/'+slug);
    await page.waitForFunction(t=>customElements.get(t),tag(slug==='umbrella'?components[0]:slug));
    const registered=await page.evaluate(tags=>tags.filter(t=>customElements.get(t)),components.map(tag));
    assert.deepEqual(registered,slug==='umbrella'?components.map(tag):[tag(slug)],slug+' registered tags');
  }
  assert.deepEqual(errors,[]);
  console.log('PASS: 8 keyboard instruments, dew follow-through, bark latch, independent roots, staged canopy, spore and fern state, normal press drag plus touch cancel and reduced snap, all 8 mobile routes and 9 cold offline installs.');
 }finally{
  await browser?.close();
  if(server)await new Promise(r=>server.close(r));
  await rm(installed,{recursive:true,force:true});
 }
})().catch(error=>{console.error(error);process.exitCode=1;});

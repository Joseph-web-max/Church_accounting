(function(){
  let deferredPrompt=null;
  const style=document.createElement('style');
  style.textContent='#churchInstallBtn{position:fixed;right:16px;bottom:16px;z-index:10000;background:#0d6efd;color:#fff;border:0;border-radius:999px;padding:12px 18px;font:700 13px/1.2 Arial,sans-serif;box-shadow:0 5px 20px rgba(0,0,0,.28);cursor:pointer}#churchInstallBtn:focus{outline:3px solid #9bc5ff;outline-offset:3px}';
  document.head.appendChild(style);
  function addButton(){
    if(document.getElementById('churchInstallBtn'))return;
    const b=document.createElement('button');b.id='churchInstallBtn';b.type='button';b.textContent='⬇ Install App';
    b.addEventListener('click',async function(){
      if(deferredPrompt){
        deferredPrompt.prompt();
        const choice=await deferredPrompt.userChoice;
        if(choice&&choice.outcome==='accepted'){b.textContent='✓ App Installed';b.hidden=true;}
        deferredPrompt=null;
        return;
      }
      if(window.matchMedia('(display-mode: standalone)').matches||window.navigator.standalone){b.textContent='✓ App Installed';b.hidden=true;return;}
      const isIOS=/iphone|ipad|ipod/i.test(navigator.userAgent);
      alert(isIOS?'To install: tap the Share button in Safari, then choose “Add to Home Screen”.':'To install: open your browser menu (⋮) and choose “Install app” or “Add to Home screen”. If the option is missing, reload this page and try again.');
    });
    document.body.appendChild(b);
  }
  window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();deferredPrompt=e;});
  window.addEventListener('appinstalled',function(){const b=document.getElementById('churchInstallBtn');if(b){b.textContent='✓ App Installed';b.hidden=true;}deferredPrompt=null;});
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',addButton);else addButton();
  if('serviceWorker' in navigator){window.addEventListener('load',function(){navigator.serviceWorker.register('./sw.js').catch(function(err){console.warn('Service worker registration failed:',err);});});}
})();
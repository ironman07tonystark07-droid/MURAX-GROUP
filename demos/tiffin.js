// MURAX GROUP — Project 5: Tiffin Service
const menuButton=document.querySelector('.menu-toggle');
const navigation=document.querySelector('.primary-nav');
if(menuButton&&navigation){
  menuButton.addEventListener('click',()=>{const open=navigation.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Close navigation':'Open navigation');});
  navigation.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{navigation.classList.remove('open');menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','Open navigation');}));
  document.addEventListener('keydown',event=>{if(event.key==='Escape'){navigation.classList.remove('open');menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','Open navigation');}});
}
const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
const form=document.getElementById('tiffin-form');const message=document.getElementById('form-message');
if(form&&message){form.addEventListener('submit',event=>{event.preventDefault();if(!form.reportValidity())return;const name=document.getElementById('customer-name').value.trim();message.textContent=`Thanks, ${name}! This demo enquiry was validated locally. No real order was sent.`;form.reset();});}

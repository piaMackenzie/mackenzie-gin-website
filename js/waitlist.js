(function(){
  'use strict';
  const form=document.getElementById('waitlistForm');
  if(!form)return;
  const email=form.querySelector('#email');
  const consent=form.querySelector('#privacyConsent');
  const status=document.getElementById('formStatus');
  form.addEventListener('submit',(event)=>{
    event.preventDefault();
    status.textContent='';
    if(!email.validity.valid){status.textContent='Please enter a valid email address.';email.focus();return;}
    if(!consent.checked){status.textContent='Please confirm your consent to receive launch updates.';consent.focus();return;}
    const subscribers=JSON.parse(localStorage.getItem('mackenzieWaitlist')||'[]');
    if(!subscribers.includes(email.value.trim().toLowerCase()))subscribers.push(email.value.trim().toLowerCase());
    localStorage.setItem('mackenzieWaitlist',JSON.stringify(subscribers));
    form.reset();
    status.textContent='Thank you. Your interest has been noted for launch.';
  });
}());

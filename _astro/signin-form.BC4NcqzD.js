function e(e){try{let t=e??globalThis.localStorage,n=JSON.parse(t.getItem(`sveltia-cms.user`)??`{}`).token;return typeof n==`string`?n:``}catch{return``}}function t(e,t){e.setItem(`sveltia-cms.user`,JSON.stringify({backendName:`github`,token:t}))}async function n(e,t,n){let r=await fetch(`${e}${t}`,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify(n)}).catch(()=>{throw Error(`Нет связи с сервером. Проверьте интернет и попробуйте ещё раз.`)}),i=await r.json().catch(()=>({}));if(!r.ok)throw Error(typeof i.error==`string`?i.error:`Ошибка ${r.status}`);return i}function r(e,r,i){e.innerHTML=`
    <form class="signin-form">
      <h2>Вход в студию</h2>
      <p class="hint">Введите свою почту. Мы пришлём на неё код для входа.</p>
      <label>Почта <input name="email" type="email" autocomplete="email" required /></label>
      <label class="code" hidden>Код из письма
        <input name="code" inputmode="numeric" autocomplete="one-time-code" maxlength="6" />
      </label>
      <button class="button" type="submit">Получить код</button>
      <p class="note" role="status" aria-live="polite"></p>
    </form>`;let a=e.querySelector(`form`),o=a.querySelector(`[name=email]`),s=a.querySelector(`.code`),c=a.querySelector(`[name=code]`),l=a.querySelector(`button`),u=a.querySelector(`.note`);e.hidden=!1,o.focus(),a.addEventListener(`submit`,async a=>{if(a.preventDefault(),l.disabled)return;l.disabled=!0;let d=s.hidden;u.textContent=d?`Отправляем письмо…`:`Проверяем код…`;try{if(d)await n(r,`/auth/api/code`,{email:o.value}),s.hidden=!1,c.required=!0,c.focus(),l.textContent=`Войти`,u.textContent=`Код отправлен на ${o.value.trim()}. Письмо приходит за минуту, загляните и в «Спам».`;else{let a=await n(r,`/auth/api/verify`,{email:o.value,code:c.value});t(localStorage,String(a.token)),e.hidden=!0,i()}}catch(e){u.textContent=e instanceof Error?e.message:`Не получилось.`}finally{l.disabled=!1}})}export{e as n,r as t};
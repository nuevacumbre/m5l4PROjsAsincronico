// Estado global
let currentMethod = 'callback';
let apiBtn = document.getElementById('apiBtn');
let statusDiv = document.getElementById('status');
let resultDiv = document.getElementById('result');

// Selectores de método
document.querySelectorAll('.method-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelector('.method-btn.active').classList.remove('active');
    btn.classList.add('active');
    currentMethod = btn.dataset.method;
    resultDiv.textContent = `Método cambiado a: ${currentMethod.toUpperCase()}`;
    statusDiv.textContent = 'Listo para probar';
  });
});

// Simulación API (3s delay, 50% error)
function simularAPI(callback) {
  setTimeout(() => {
    const exito = Math.random() >= 0.5;
    callback({
      exito,
      datos: exito ? 'Usuario: john.doe@email.com' : 'Error 500: Servidor caído'
    });
  }, 3000);
}

// 1. CALLBACK
function consultarAPICallback() {
  statusDiv.textContent = '⏳ Cargando con CALLBACK...';
  statusDiv.className = 'status loading';
  apiBtn.disabled = true;
  
  simularAPI((resultado) => {
    apiBtn.disabled = false;
    if (resultado.exito) {
      statusDiv.textContent = '✅ ÉXITO con Callback';
      statusDiv.className = 'status success';
      resultDiv.textContent = `Datos: ${resultado.datos}`;
      console.log('🎉 CALLBACK: Éxito!', resultado.datos);
    } else {
      statusDiv.textContent = '❌ ERROR con Callback';
      statusDiv.className = 'status error';
      resultDiv.textContent = `Error: ${resultado.datos}`;
      console.log('💥 CALLBACK: Error!', resultado.datos);
    }
  });
}

// 2. PROMISE
function consultarAPIPromise() {
  statusDiv.textContent = '⏳ Cargando con PROMISE...';
  statusDiv.className = 'status loading';
  apiBtn.disabled = true;
  
  const promesa = new Promise((resolve, reject) => {
    console.log('📋 PROMISE: Estado PENDING');
    simularAPI((resultado) => {
      if (resultado.exito) {
        resolve(resultado.datos);
      } else {
        reject(resultado.datos);
      }
    });
  });

  promesa
    .then((datos) => {
      apiBtn.disabled = false;
      statusDiv.textContent = '✅ ÉXITO con Promise';
      statusDiv.className = 'status success';
      resultDiv.textContent = `Datos: ${datos}`;
      console.log('🎉 PROMISE: RESUELTA!', datos);
    })
    .catch((error) => {
      apiBtn.disabled = false;
      statusDiv.textContent = '❌ ERROR con Promise';
      statusDiv.className = 'status error';
      resultDiv.textContent = `Error: ${error}`;
      console.log('💥 PROMISE: RECHAZADA!', error);
    });
}

// 3. ASYNC/AWAIT
async function consultarAPIAsync() {
  statusDiv.textContent = '⏳ Cargando con ASYNC/AWAIT...';
  statusDiv.className = 'status loading';
  apiBtn.disabled = true;
  
  try {
    console.log('🌐 ASYNC: Iniciando consulta...');
    const respuesta = await new Promise((resolve, reject) => {
      simularAPI((resultado) => {
        if (resultado.exito) resolve(resultado.datos);
        else reject(resultado.datos);
      });
    });
    
    apiBtn.disabled = false;
    statusDiv.textContent = '✅ ÉXITO con Async/Await';
    statusDiv.className = 'status success';
    resultDiv.textContent = `Datos: ${respuesta}`;
    console.log('🎉 ASYNC/AWAIT: Éxito!', respuesta);
  } catch (error) {
    apiBtn.disabled = false;
    statusDiv.textContent = '❌ ERROR con Async/Await';
    statusDiv.className = 'status error';
    resultDiv.textContent = `Error: ${error}`;
    console.log('💥 ASYNC/AWAIT: Error capturado!', error);
  }
}

// Evento principal
apiBtn.addEventListener('click', () => {
  console.clear();
  console.log(`🔄 Ejecutando método: ${currentMethod.toUpperCase()}`);
  
  switch(currentMethod) {
    case 'callback': consultarAPICallback(); break;
    case 'promise': consultarAPIPromise(); break;
    case 'async': consultarAPIAsync(); break;
  }
});
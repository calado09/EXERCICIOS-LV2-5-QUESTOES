// 1. Tabuada Personalizada
document.getElementById('btnTabuada').addEventListener('click', () => {
  const num = parseInt(document.getElementById('numTabuada').value);
  const res = document.getElementById('resTabuada');

  if (isNaN(num)) {
    res.textContent = 'Por favor, informe um número válido.';
    return;
  }

  let saida = '';
  for (let i = 1; i <= 10; i++) {
    saida += `${num} x ${i} = ${num * i}\n`;
  }
  res.textContent = saida;
});

// 2. Números Pares
document.getElementById('btnPares').addEventListener('click', () => {
  const num = parseInt(document.getElementById('numPares').value);
  const res = document.getElementById('resPares');

  if (isNaN(num) || num < 1) {
    res.textContent = 'Informe um número maior ou igual a 1.';
    return;
  }

  let pares = [];
  for (let i = 1; i <= num; i++) {
    if (i % 2 === 0) {
      pares.push(i);
    }
  }

  res.textContent = pares.length > 0 ? pares.join(', ') : 'Nenhum número par no intervalo.';
});

// 3. Soma de Intervalo
document.getElementById('btnSoma').addEventListener('click', () => {
  const num = parseInt(document.getElementById('numSoma').value);
  const res = document.getElementById('resSoma');

  if (isNaN(num) || num < 1) {
    res.textContent = 'Informe um número maior ou igual a 1.';
    return;
  }

  let soma = 0;
  for (let i = 1; i <= num; i++) {
    soma += i;
  }

  res.textContent = `A soma de todos os números de 1 até ${num} é: ${soma}`;
});

// 4. Cálculo de Fatorial (com laço de repetição)
document.getElementById('btnFatorial').addEventListener('click', () => {
  const num = parseInt(document.getElementById('numFatorial').value);
  const res = document.getElementById('resFatorial');

  if (isNaN(num) || num < 0) {
    res.textContent = 'Informe um número inteiro positivo ou zero.';
    return;
  }

  let fatorial = 1;
  let passos = [];

  for (let i = num; i >= 1; i--) {
    fatorial *= i;
    passos.push(i);
  }

  if (num === 0) {
    res.textContent = '0! = 1';
  } else {
    res.textContent = `${num}! = ${passos.join(' × ')} = ${fatorial}`;
  }
});

// 5. Verificador de Números Primos
document.getElementById('btnPrimo').addEventListener('click', () => {
  const num = parseInt(document.getElementById('numPrimo').value);
  const res = document.getElementById('resPrimo');

  if (isNaN(num) || num < 1) {
    res.textContent = 'Informe um número inteiro maior que 0.';
    return;
  }

  if (num === 1) {
    res.textContent = 'O número 1 não é considerado primo.';
    return;
  }

  let ehPrimo = true;
  for (let i = 2; i < num; i++) {
    if (num % i === 0) {
      ehPrimo = false;
      break;
    }
  }

  if (ehPrimo) {
    res.textContent = `O número ${num} é PRIMO (divisível apenas por 1 e por ele mesmo).`;
  } else {
    res.textContent = `O número ${num} NÃO é primo.`;
  }
});



//  EVENT LISTENER A SUA ESCOLHA

const btnTema = document.getElementById('btnTema');

btnTema.addEventListener('click', () => {
  // Alterna a classe 'dark-mode' no elemento <body>
  document.body.classList.toggle('dark-mode');
  
});
let arr = [];

function delay(i) {
  const newPromise = new Promise(res => {
    setTimeout(() => {
      arr.push(i);
      res(arr);
    }, i * 1000);
  });

  return newPromise;
}

async function timer(n) {
  console.log('Start Timer');
  for (let i = 0; i <= n; i++) {
    const result = await delay(i);
    let arr = result;
    console.log(arr);
  }

  console.log('End Timer');
}

timer(5);

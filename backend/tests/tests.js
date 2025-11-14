// fetch('http://localhost:5000/login/ilan', {
//     method: 'POST',
//     headers: {
//         'Content-Type': 'application/json',
//     },
//     body: JSON.stringify({
//         username: 'benmo',
//         password: 'ben',
//     }),
// })
// .then(response => response.json())
// .then(data => console.log(data))
// .catch(error => console.error('Error:', error));
fetch('https://data-bank-israel-war-app.vercel.app/login/ilan', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
    },
    body: JSON.stringify({
        username: "Ilan.Manor",
        password: "ManorIlan123!@#",
    }),
})
.then(response => response.json())
.then(data => console.log(data))
.catch(error => console.error('Error:', error));

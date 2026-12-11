const express = require('express');
const users = require('./MOCK_DATA.json');
const app = express();
const port = 8011;

// ROUTES

app.get('/users', (req, res) => {
    const html = `
    <ul>
        ${users.map((user) => `<li>${user.first_name}</li>`).join("") }
    </ul>`;
    res.send(html);
})

app.get('/api/users', (req,res) => {
    return res.json(users)
})

app.post('/api/users', (req,res) => {
    return res.json({ status: "pending" });
})

app.route('/api/users/:id')
    .get((req, res) => {
    const id =Number( req.params.id);
    const user = users.find((user) => { return user.id === id });
    return res.json(user);
    })
    .patch((req, res) => {
        //edit user with id
        return res.json({ status: "pending" });
    })
    .delete((req, res) => {
        return res.json({ status: "pending" });
    })





app.listen(port,()=>console.log(`server started : ${port}`))

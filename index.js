import express from 'express'
const app = express()
const PORT = process.env.PORT || 5000

app.get('/', (req, res) => {
    res.send('Users are coming soon!...')
})

const users = [
    {
        id: 1,
        name: "Rahim Ahmed",
        email: "rahim@example.com"
    },
    {
        id: 2,
        name: "Karim Hasan",
        email: "karim@example.com"
    },
    {
        id: 3,
        name: "Nusrat Jahan",
        email: "nusrat@example.com"
    },
    {
        id: 4,
        name: "Tanvir Islam",
        email: "tanvir@example.com"
    },
    {
        id: 5,
        name: "Farhana Akter",
        email: "farhana@example.com"
    },

];

app.get('/users', (req, res) => {
    res.send(users)
})

app.listen(PORT,()=>{
    console.log(`Server is running on ${PORT}`);
    
})
//port 
// serevre listening
// DB connection 
const app= require('./app.js')
require('./config/db.js')

app.listen(3000,()=>{
    console.log('server is running ')
})

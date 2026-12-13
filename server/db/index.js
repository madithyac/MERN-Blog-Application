const mongoose = require('mongoose');

mongoose.set('strictQuery', false);

mongoose.connect('mongodb+srv://adithyac76_db_user:ETVKxpxDkkoChMBz@cluster0.kfen5ue.mongodb.net/'

)
    .then(() => console.log('MongoDB connection succesfull !'))
    .catch((e) => console.log(e));
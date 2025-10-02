const amqp = require('amqplib')
const RABBIT_MQ = process.env.RABBITMQ_URL

let connection, channel

async function connect(){
    connection = await amqp.connect(RABBIT_MQ)
    channel = await connection.createChannel()

    console.log("RabbitMQ connected");
    
}


async function publishToQueue(queueName, data){
    if(!channel) await connect()
    
    await channel.assertQueue(queueName)
    channel.sendToQueue(queueName, Buffer.from(data))
}


async function subscribeToQueue(queueName, callback) {
    if(!channel) await connect()
    await channel.assertQueue(queueName)

    channel.consume(queueName, (message) =>{
        callback(message.content.toString())
        channel.ack(message)
    })
}



module.exports = {
    connect,
    subscribeToQueue,
    publishToQueue
}
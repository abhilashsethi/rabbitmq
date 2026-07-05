import amqp from "amqplib";

const smsNotification = async () => {
  try {
    const connection = await amqp.connect("amqp://localhost");
    const channel = await connection.createChannel()

    const exchange = "new_product_lunch"
    const exchangeType = "fanout"

    await channel.assertExchange(exchange, exchangeType, { durable: true })

    const queue = await channel.assertQueue("", { exclusive: true })
    console.log("Waiting for messages", queue)

    await channel.bindQueue(queue.queue, exchange, "")

    channel.consume(queue.queue, (message) => {
      if (message !== null) {
        const product = JSON.parse(message.content.toString())
        console.log("Sending push notification...:", product.name)
        channel.ack(message)
      }
    })

    channel.consume()
  } catch (error) {
    console.log(error)
  }
}

smsNotification()
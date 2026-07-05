import amqp from "amqplib"

const receiveMessage = async () => {
  try {
    const connection = await amqp.connect("amqp://localhost");
    const channel = await connection.createChannel();
    const exchange = "notification-exchange"
    const queue = "order_queue";

    await channel.assertExchange(exchange, "topic", { durable: true })
    await channel.assertQueue(queue, { durable: true })

    await channel.bindQueue(queue, exchange, "order.*")

    console.log("Waiting for message")

    channel.consume(queue, (message) => {
      if (message !== null) {
        console.log("Received message: ", JSON.parse(message.content))
        channel.ack(message)
      }
    }, { noAck: false })


  } catch (error) {
    console.error("Error occurred:", error);
  }
}

receiveMessage()
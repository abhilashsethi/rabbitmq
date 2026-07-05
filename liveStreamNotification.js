import amqp from "amqplib";

const consumeLiveStreamNotification = async () => {
  try {
    const connection = await amqp.connect("amqp://localhost");
    const channel = await connection.createChannel();

    const exchange = "header-exchange"
    const exchangeType = "headers"

    await channel.assertExchange(exchange, exchangeType, { durable: true })

    const q = await channel.assertQueue("", { exclusive: true })
    console.log("Waiting for live stream notifications...", q)

    await channel.bindQueue(q.queue, exchange, "", {
      "x-match": "all",
      "notification-type": "live_stream",
      "content-type": "gaming"
    })

    channel.consume(q.queue, (msg) => {
      if (msg !== null) {
        const message = msg.content.toString()
        console.log("Received live stream notification: ", message)
        channel.ack(msg)
      }
    })
  } catch (error) {
    console.error("Error occurred:", error);
  }
}

consumeLiveStreamNotification()
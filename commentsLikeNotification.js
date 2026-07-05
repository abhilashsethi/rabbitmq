import amqp from "amqplib";

const consumeLikeCommentsNotification = async () => {
  try {
    const connection = await amqp.connect("amqp://localhost");
    const channel = await connection.createChannel();

    const exchange = "header-exchange"
    const exchangeType = "headers"

    await channel.assertExchange(exchange, exchangeType, { durable: true })

    const q = await channel.assertQueue("", { exclusive: true })
    console.log("Waiting for new comments/likes notifications...", q)

    await channel.bindQueue(q.queue, exchange, "", {
      "x-match": "any",
      "notification-type-comment": "comment",
      "notification-type-like": "like",
      "content-type": "vlog"
    })

    channel.consume(q.queue, (msg) => {
      if (msg !== null) {
        const message = msg.content.toString()
        console.log("Received comments/likes notification: ", message)
        channel.ack(msg)
      }
    })
  } catch (error) {
    console.error("Error occurred:", error);
  }
}

consumeLikeCommentsNotification()
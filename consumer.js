import amqp from "amqplib";

async function receiveMail() {
  try {
    const connection = await amqp.connect("amqp://localhost");
    const channel = await connection.createChannel();

    await channel.assertQueue("mail_queue", { durable: true });

    channel.consume("mail_queue", (message) => {
      if (message !== null) {
        console.log("Rcv message ", JSON.parse(message.content))
        channel.ack(message)
      }
    })

  } catch (error) {
    console.log(error)
  }
}

receiveMail()
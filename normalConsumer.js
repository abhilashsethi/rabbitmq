import amqp from "amqplib";

async function receiveMail() {
  try {
    const connection = await amqp.connect("amqp://localhost");
    const channel = await connection.createChannel();

    await channel.assertQueue("normal_user_queue", { durable: true });

    channel.consume("normal_user_queue", (message) => {
      if (message !== null) {
        console.log("Rcv message for normal user ", JSON.parse(message.content))
        channel.ack(message)
      }
    })

  } catch (error) {
    console.log(error)
  }
}

receiveMail()
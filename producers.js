import amqp from "amqplib"

async function sendMail() {
  try {
    const connection = await amqp.connect("amqp://localhost")
    const channel = await connection.createChannel()
    const exchange = "mail_exchange"
    const routingKeyForSubUser = "send_mail_sub_user"
    const routingKeyForNormalUser = "send_mail_normal_user"

    const message = {
      to: "normal@credore.xyz",
      from: "rahul@credore.xyz",
      subject: "Hello Rahul",
      body: "Thank you"
    }

    await channel.assertExchange(exchange, "direct", { durable: false })
    await channel.assertQueue("sub_user_queue", { durable: true })
    await channel.assertQueue("normal_user_queue", { durable: true })

    await channel.bindQueue("sub_user_queue", exchange, routingKeyForSubUser)
    await channel.bindQueue("normal_user_queue", exchange, routingKeyForNormalUser)

    const published = channel.publish(exchange, routingKeyForNormalUser, Buffer.from(JSON.stringify(message)))
    console.log("Mail data was sent", message)
    console.log(published)

    await channel.close()
    await connection.close()

  } catch (error) {
    console.log(error)
  }
}

sendMail()
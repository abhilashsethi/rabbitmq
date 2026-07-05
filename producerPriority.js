import amqp from "amqplib"

const sendMessage = async () => {
  try {
    const connection = await amqp.connect("amqp://localhost");
    const channel = await connection.createChannel();

    const exchange = "priority_exchange"
    const exchangeType = "direct";
    const queue = "priority_queue"
    const routingKey = "priority_routing_key"

    await channel.assertExchange(exchange, exchangeType, { durable: true })
    await channel.assertQueue(queue, { durable: true, arguments: { "x-max-priority": 10 } })
    await channel.bindQueue(queue, exchange, routingKey)

    const data = [
      { message: "Low priority message", priority: 1 },
      { message: "Medium priority message", priority: 5 },
      { message: "High priority message", priority: 8 }
    ]

    data.map((msg) => {
      channel.publish(exchange, routingKey, Buffer.from(msg.message), { priority: msg.priority })
    })

    console.log("All messages sent")

    setTimeout(() => {
      connection.close()
    }, 500)
  } catch (error) {
    console.error("Error occurred", error);

  }
}

sendMessage()
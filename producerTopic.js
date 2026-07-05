import amqp from "amqplib";

const sendMessage = async (routingKey, message) => {
  try {
    const connection = await amqp.connect("amqp://localhost");
    const channel = await connection.createChannel();
    const exchange = "notification-exchange"
    const exchangeType = "topic";

    await channel.assertExchange(exchange, exchangeType, { durable: true })
    channel.publish(exchange, routingKey, Buffer.from(JSON.stringify(message)), { persistent: true });

    console.log(" [x] sent '%s':'%s'", routingKey, JSON.stringify(message));
    console.log(`Msg was sent to exchange '${exchange}' with routing key '${routingKey}'`);

    setTimeout(() => {
      connection.close();
      process.exit(0);
    }, 500);
  } catch (error) {
    console.error("Error occurred:", error);
  }
}

sendMessage("order.placed", { orderId: 123, status: "placed" });
sendMessage("payment.processed", { paymentId: 456, status: "processed" });

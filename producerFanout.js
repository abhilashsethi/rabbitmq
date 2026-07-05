import amqp from "amqplib";

const announceNewProduct = async (product) => {
  try {
    const connection = await amqp.connect("amqp://localhost");
    const channel = await connection.createChannel();
    const exchange = "new_product_lunch"
    const exchangeType = "fanout";

    await channel.assertExchange(exchange, exchangeType, { durable: true })

    const message = JSON.stringify(product)
    channel.publish(exchange, "", Buffer.from(message), { persistent: true });


    console.log(`Msg was sent to exchange '${exchange}' with message: ${message}`);

    setTimeout(() => {
      connection.close();
      process.exit(0);
    }, 500);
  } catch (error) {
    console.error("Error occurred:", error);
  }
}

announceNewProduct({ orderId: 456, name: "Product 1", description: "This is product 1", price: 100 });

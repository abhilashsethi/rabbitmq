import amqp from 'amqplib';

const consumeMessage = async () => {
  try {
    const connection = await amqp.connect('amqp://localhost');
    const channel = await connection.createChannel();

    const exchange = 'priority_exchange';
    const exchangeType = 'direct';
    const queue = 'priority_queue';
    const routingKey = 'priority_routing_key';

    await channel.assertExchange(exchange, exchangeType, { durable: true });
    await channel.assertQueue(queue, { durable: true, arguments: { 'x-max-priority': 10 } });
    await channel.bindQueue(queue, exchange, routingKey);

    console.log(`Waiting for messages in ${queue}. To exit process CTRL+C`)

    channel.consume(queue, (msg) => {
      if (msg !== null) {
        console.log(`Received message: ${msg.content.toString()}`);

        channel.ack(msg);
      }
    })

  } catch (error) {
    console.error("Error occurred", error)
  }
}

consumeMessage();
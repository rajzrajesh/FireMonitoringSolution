using RabbitMQ.Client;
using System.Text.Json;
using DeviceService.Models;
public class DeviceAlertPublisher
{
    private const string ExchangeName = "fire.events";

    public async Task PublishAsync(Device device)
    {
        var factory = new ConnectionFactory
        {
            HostName = "localhost"
        };

        await using var connection = await factory.CreateConnectionAsync();
        await using var channel = await connection.CreateChannelAsync();]

        // Create durable exchange
        await channel.ExchangeDeclareAsync(
            exchange: ExchangeName,
            type: ExchangeType.Topic,
            durable: true,
            autoDelete: false);

        var body = JsonSerializer.SerializeToUtf8Bytes(device);

        var properties = new BasicProperties
        {
            Persistent = true,
            ContentType = "application/json",
            MessageId = Guid.NewGuid().ToString()
        };

        await channel.BasicPublishAsync(
            exchange: ExchangeName,
            routingKey: "device.alert.detected",
            mandatory: false,
            basicProperties: properties,
            body: body);

        Console.WriteLine(
            $"[Publisher] Device Alert Published : {device.DeviceName}");
    }
}
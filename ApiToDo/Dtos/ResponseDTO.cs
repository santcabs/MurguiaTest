using System.Text.Json.Serialization;

namespace ApiToDo.Dtos;
public class ResponseDTO<T>
{
    public string Mensaje { get; set; } = string.Empty;

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    public T? Data { get; set; }
}
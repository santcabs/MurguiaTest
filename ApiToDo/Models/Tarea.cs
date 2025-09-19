namespace ApiToDo.Models;
public class Tarea
{
    public int Id { get; set; }
    public string Descripcion { get; set; } = string.Empty;
    public bool Importante { get; set; }
}
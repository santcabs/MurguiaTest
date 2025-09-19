using System.ComponentModel.DataAnnotations;
using CsvHelper.Configuration.Attributes;

namespace ApiToDo.Dtos;

public class InputTareaDTO
{
    [Required, MaxLength(100)]
    public string Descripcion { get; set; } = string.Empty;

    [Default(false)]
    public bool Importante { get; set; }
}

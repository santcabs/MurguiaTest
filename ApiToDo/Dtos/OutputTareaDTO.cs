using System;
using CsvHelper.Configuration.Attributes;

namespace ApiToDo.Dtos;

public class OutputTareaDTO
{
    public int Id { get; set; }    
    public string Descripcion { get; set; } = string.Empty;
    public bool Importante { get; set; }
}

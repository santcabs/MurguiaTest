using System.Globalization;
using CsvHelper;
using CsvHelper.Configuration;
using ApiToDo.Models;
using ApiToDo.Dtos;

namespace ApiToDo.Services;

public class TareasService
{
    private readonly string _archivo = "TODOLIST.csv";
    private readonly string _noEncontrado = "La tarea solicitada no fue encontrada";
    private readonly CsvConfiguration _configuracion = new CsvConfiguration(CultureInfo.InvariantCulture)
    {
        HasHeaderRecord = true,
    };

    public List<Tarea> LeeArchivo()
    {
        if (!File.Exists(_archivo)) return [];

        using var reader = new StreamReader(_archivo);
        using var csv = new CsvReader(reader, _configuracion);
        return [.. csv.GetRecords<Tarea>()];
    }

    public void GuardaArchivo(List<Tarea> tareas)
    {
        using var writer = new StreamWriter(_archivo);
        using var csv = new CsvWriter(writer, _configuracion);
        csv.WriteHeader<Tarea>();
        csv.NextRecord();
        csv.WriteRecords(tareas);
    }

    public Tarea AgregarTarea(InputTareaDTO tarea)
    {
        var listaTareas = LeeArchivo();
        var id = listaTareas.Any() ? listaTareas.Max(t => t.Id) + 1 : 1;
        Tarea nTarea = new()
        {
            Id = id,
            Descripcion = tarea.Descripcion,
            Importante = tarea.Importante
        };
        listaTareas.Add(nTarea);
        GuardaArchivo(listaTareas);
        return nTarea;
    }

    public bool EliminaTarea(int id)
    {
        var tareas = LeeArchivo();
        var eliminado = tareas.RemoveAll(t => t.Id == id) > 0;
        if (!eliminado)
        {
          throw new KeyNotFoundException(_noEncontrado);   
        }
        GuardaArchivo(tareas);
        return eliminado;
    }

    public Tarea ActualizaTarea(int id, InputTareaDTO tarea)
    {
        var listaTareas = LeeArchivo();
        var tareaEditable = listaTareas.FirstOrDefault(t => t.Id == id);

        if (tareaEditable == null)
        {
            throw new KeyNotFoundException(_noEncontrado);
        }
        tareaEditable.Descripcion = tarea.Descripcion;
        tareaEditable.Importante = tarea.Importante;
        GuardaArchivo(listaTareas);
        return tareaEditable;
    }
}

using ApiToDo.Dtos;
using ApiToDo.Services;
using Microsoft.AspNetCore.Mvc;

namespace ApiToDo.Controllers
{
    [Route("[controller]")]
    [ApiController]
    public class TareasController : ControllerBase
    {
        private readonly string _msgExito = "Consulta realizada exitosamente";
        private readonly string _msgGuardado = "Tarea guardada correctamente";
        private readonly string _msgEliminado = "Tarea eliminada correctamente";
        
        private readonly TareasService _tareasService;

        public TareasController(TareasService tareasService)
        {
            _tareasService = tareasService;
        }

        [HttpGet]
        [ProducesResponseType(typeof(ResponseDTO<List<OutputTareaDTO>>), StatusCodes.Status200OK)]
        public IActionResult ObtieneTareas()
        {
            var tareas = _tareasService.LeeArchivo();
            ResponseDTO<List<OutputTareaDTO>> res = new()
            {
                Mensaje = _msgExito,
                Data = [.. tareas.Select(t => new OutputTareaDTO
                {
                    Id = t.Id,
                    Descripcion = t.Descripcion,
                    Importante = t.Importante
                })]
            };
            return Ok(res);
        }

        [HttpPost]
        
        [ProducesResponseType(typeof(ResponseDTO<OutputTareaDTO>), StatusCodes.Status200OK)]
        public IActionResult GuardaTarea([FromBody] InputTareaDTO tarea)
        {
            var nTarea = _tareasService.AgregarTarea(tarea);
            ResponseDTO<OutputTareaDTO> res = new()
            {
                Mensaje = _msgGuardado,
                Data = new()
                {
                    Id = nTarea.Id,
                    Descripcion = nTarea.Descripcion,
                    Importante = nTarea.Importante
                }
            };
            return Ok(res);
        }

        [HttpPut("{id}")]
        [ProducesResponseType(typeof(ResponseDTO<OutputTareaDTO>), StatusCodes.Status200OK)]
        [ProducesResponseType(typeof(ResponseDTO<string>), StatusCodes.Status404NotFound)]
        public IActionResult ActualizaTarea(int id, [FromBody] InputTareaDTO tarea)
        {
            try
            {
                var tareaEditada = _tareasService.ActualizaTarea(id, tarea);
                ResponseDTO<OutputTareaDTO> res = new()
                {
                    Mensaje = _msgGuardado,
                    Data = new()
                {
                    Id = tareaEditada.Id,
                    Descripcion = tareaEditada.Descripcion,
                    Importante = tareaEditada.Importante
                }
                };
                return Ok(res);
            }
            catch (KeyNotFoundException ex)
            {
                return NotFound(new ResponseDTO<string>()
                {
                    Mensaje = ex.Message
                });
            }
        }

        [HttpDelete("{id}")]
        [ProducesResponseType(typeof(ResponseDTO<string>), StatusCodes.Status200OK)]
        [ProducesResponseType(typeof(ResponseDTO<string>), StatusCodes.Status404NotFound)]
        public IActionResult EliminaTarea(int id)
        {
            try
            {
                var eliminado = _tareasService.EliminaTarea(id);
                return Ok(new ResponseDTO<string>()
                {
                    Mensaje = _msgEliminado,
                });

            }
            catch (KeyNotFoundException ex)
            {
                return NotFound(new ResponseDTO<string>()
                {
                    Mensaje = ex.Message
                });
            }
        }
    }
}

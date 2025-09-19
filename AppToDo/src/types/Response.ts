import { Response } from "../models/response";
import { Tarea } from "../models/tarea";

export type ListaTareasResponse = Response<Tarea[]>;
export type TareaResponse = Response<Tarea>;
export type OnlyResponse = Response<null>; 
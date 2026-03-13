import { Injectable } from '@nestjs/common';
import { eventos } from './models/eventos'; 
import { CreateEventoDto } from './dto/create-eventos.dto';

@Injectable()
export class EventosService {
    private eventosList: eventos[] = []; 
    private idContador: number = 1;




    createEvento(nuevoEvento: CreateEventoDto): eventos {
        const evento: eventos = {
            id: this.idContador,
            nombre: nuevoEvento.nombre,
            lugar: nuevoEvento.lugar,
            fecha: nuevoEvento.fecha,
            capacidad: nuevoEvento.capacidad
        }
        
    


        this.eventosList.push(evento); 
        
        this.idContador += 1;
        return evento;
    }





    getAllEvento(): eventos[] {
        return this.eventosList;
    }




    getEventoById(id: number): eventos {
        return this.eventosList.find((evento) => evento.id == id)!; 
    }

    updateEvento(id: number, eventoDto: CreateEventoDto): eventos {
        const eventoUpdate = this.getEventoById(id);
        if (eventoUpdate) {
            eventoUpdate.nombre = eventoDto.nombre;
            eventoUpdate.lugar = eventoDto.lugar;         
            eventoUpdate.fecha = eventoDto.fecha;         
            eventoUpdate.capacidad = eventoDto.capacidad; 
        }
        return eventoUpdate;
    }

    deleteEvento(id: number): void {
        this.eventosList = this.eventosList.filter((evento) => evento.id != id); 
    }
}
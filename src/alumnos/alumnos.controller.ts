import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';

@Controller('alumnos')
export class AlumnosController {
    @Get()
    findall() {
        return [
            { id: 1, nombre: 'jose', email: 'jose@gmail.com' },
            { id: 2, nombre: 'raul', email: 'raul@gmail.com' }
        ];
    }
    @Get(':id')
    findById(@Param('id') id: string) {
        return { id };

    }

    @Post()
    create(@Body() alumno: {}) {
        return alumno;
    }

    @Put(':id')
    update(@Param('id') id: string, @Body() updateAlumno: {}) {
        return updateAlumno;
    }

    @Delete(':id')
    delete(@Param('id') id: string) {
        return { id };
    }

}

import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';

@Controller('materias')
export class MateriasController {
    @Get()
    findall() {
        return [
            { id: 1, nombre: 'mario', email: 'mario@gmail.com', departamento: 'matematicas' },
            { id: 2, nombre: 'maria', email: 'maria@gmail.com', departamento: 'computacion' }
        ];
    }


    @Post()
    create(@Body() materia: {}) {
        return materia;
    }

    @Put(':id')
    update(@Param('id') id: string, @Body() updateMateria: {}) {
        return updateMateria;
    }

    @Delete(':id')
    delete(@Param('id') id: string) {
        return { id };
    }
}

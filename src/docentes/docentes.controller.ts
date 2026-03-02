import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';

@Controller('docentes')
export class DocentesController {
    @Get()
    findall() {
        return [
            { id: 1, nombre: 'mario', email: 'mario@gmail.com', departamento: 'matematicas' },
            { id: 2, nombre: 'maria', email: 'maria@gmail.com', departamento: 'computacion' }
        ];
    }


    @Post()
    create(@Body() docente: {}) {
        return docente;
    }

    @Put(':id')
    update(@Param('id') id: string, @Body() updateDocente: {}) {
        return updateDocente;
    }

    @Delete(':id')
    delete(@Param('id') id: string) {
        return { id };
    }
}

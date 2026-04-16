import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Get(':id')
  findOne(@Param('id') id: string){
    return this.usersService.findOne(+id);
  }

  @Get()
  findAll() {
    return this.usersService.findAll();
  }

  @Post('signup')
  create(@Body() body: { name: string; email: string; password: string }) {
    return this.usersService.create(body);
  }

  @Post('signin')
  login(@Body() body: { email: string; password: string }) {
    return this.usersService.login(body);
  }


@Put(':id')
update(
  @Param('id') id: string,
  @Body(): { name?: string; email?: string; password: string },
) {
  return this.usersService.update(+id, body);
 }

 @Delete(':id')
 delete(@Param('id') id: string){
  return this.usersService.delete(+id);
 }
}
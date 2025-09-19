import { ApiProperty } from '@nestjs/swagger';

export class LoginDto {
  @ApiProperty({
    description: 'Username for authentication',
    example: 'john.doe@company.com',
  })
  username: string;

  @ApiProperty({
    description: 'Plain text password for authentication',
    example: 'Admin123!',
  })
  password: string;
}

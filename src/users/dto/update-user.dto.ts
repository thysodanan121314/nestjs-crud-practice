import { PartialType } from '@nestjs/mapped-types';
import { CreateUserDto } from './crate-user.dto.js';

export class UpdateUserDto extends PartialType(CreateUserDto) {}
//PartialType ធ្វើឲ្យគ្រប់ field ក្លាយជា optional ពេលកែ។
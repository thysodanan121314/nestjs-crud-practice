import { PartialType } from '@nestjs/mapped-types';
import { CreateProductDto } from './create-product.dto.js';

export class UpdateProductDto extends PartialType(CreateProductDto, {
  skipNullProperties: false, // ផ្ញើ null មក ក៏ត្រូវ validate
}) {}
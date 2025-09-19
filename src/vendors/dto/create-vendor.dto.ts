import { ApiProperty } from '@nestjs/swagger';

export class CreateVendorDto {
  @ApiProperty({
    description: 'Unique vendor code',
    example: 'VND-001',
  })
  vendor_code: string;

  @ApiProperty({
    description: 'Vendor name',
    example: 'Tech Solutions Ltd',
  })
  name: string;

  @ApiProperty({
    description: 'Legal name of the vendor',
    example: 'Tech Solutions Limited',
  })
  legal_name: string;

  @ApiProperty({
    description: 'Tax identification number',
    example: 'TAX123456789',
  })
  tax_id: string;

  @ApiProperty({
    description: 'Vendor address',
    example: '123 Business St, Tech City, TC 12345',
  })
  address: string;

  @ApiProperty({
    description: 'List of contact persons',
    example: ['John Doe', 'Jane Smith'],
    type: [String],
  })
  contact_persons: string[];

  @ApiProperty({
    description: 'Default lead time in days',
    example: 14,
    minimum: 0,
  })
  default_lead_time_days: number;

  @ApiProperty({
    description: 'Payment terms',
    example: 'Net 30 days',
  })
  payment_terms: string;

  @ApiProperty({
    description: 'Supported tax slabs',
    example: ['GST-18%', 'GST-12%'],
    type: [String],
  })
  supported_tax_slabs: string[];

  @ApiProperty({
    description: 'Custom fields for additional vendor information',
    example: { industry: 'Technology', rating: 'A+' },
  })
  custom_fields: Record<string, any>;
}

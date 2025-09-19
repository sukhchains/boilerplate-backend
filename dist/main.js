"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const nest_winston_1 = require("nest-winston");
const swagger_1 = require("@nestjs/swagger");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.useLogger(app.get(nest_winston_1.WINSTON_MODULE_NEST_PROVIDER));
    const config = new swagger_1.DocumentBuilder()
        .setTitle('Vendor Service API')
        .setDescription(`
      API documentation for the Vendor Service - managing tenants, vendors, orders, and invoices.
      
      ## Authentication
      Most endpoints require JWT authentication. Use the login endpoint to get a token.
      
      ## How to use authentication:
      1. Call POST /auth/login with your credentials
      2. Copy the access_token from the response
      3. Click the "Authorize" button (lock icon) at the top of this page
      4. Enter "Bearer <your_access_token>" in the authorization field
      5. Click "Authorize" and then "Close"
      6. All subsequent API calls will include the authorization header
      
      ## Schemas
      All request/response schemas are documented below. Check the 'Schemas' section for detailed field information.
    `)
        .setVersion('1.0')
        .addTag('app', 'Application health and status endpoints')
        .addTag('auth', 'Authentication and authorization endpoints')
        .addTag('tenants', 'Tenant management endpoints')
        .addTag('vendors', 'Vendor management endpoints')
        .addTag('purchase-orders', 'Purchase order management endpoints')
        .addTag('sales-orders', 'Sales order management endpoints')
        .addTag('invoices', 'Invoice management endpoints')
        .addBearerAuth({
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        name: 'JWT',
        description: 'Enter JWT token (the token will be automatically prefixed with "Bearer ")',
        in: 'header',
    }, 'JWT-auth')
        .addSecurityRequirements('JWT-auth')
        .build();
    const document = swagger_1.SwaggerModule.createDocument(app, config);
    swagger_1.SwaggerModule.setup('api', app, document);
    await app.listen(process.env.PORT || 3000);
}
void bootstrap();
//# sourceMappingURL=main.js.map
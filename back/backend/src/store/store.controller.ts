import {
    Controller,
    Get,
    UseGuards,
    Request,
} from '@nestjs/common';
import { StoreService } from './store.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';

@ApiTags('store')
@ApiBearerAuth()
@Controller('store')
@UseGuards(JwtAuthGuard, RolesGuard)
export class StoreController {
    constructor(private readonly storeService: StoreService) {}

    @Get('dashboard')
    @Roles('store_owner')
    @ApiOperation({ summary: 'Store owner dashboard' })
    async getDashboard(@Request() req) {
        return this.storeService.getDashboard(req.user.id);
    }
}

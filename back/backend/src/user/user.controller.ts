import {
    Controller,
    Get,
    Post,
    Body,
    Query,
    UseGuards,
    Request,
} from '@nestjs/common';
import { UserService } from './user.service';
import { QueryDto } from '../admin/dto/query.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { StoreWithRating } from '../types';

@ApiTags('user')
@ApiBearerAuth()
@Controller('user')
@UseGuards(JwtAuthGuard, RolesGuard)
export class UserController {
    constructor(private readonly userService: UserService) {}

    @Get('stores')
    @Roles('user')
    @ApiOperation({ summary: 'Get stores for rating' })
    async getStores(@Query() query: QueryDto):Promise<StoreWithRating[]> {
        return this.userService.getStores(query);
    }

    @Post('ratings')
    @Roles('user')
    @ApiOperation({ summary: 'Submit or update rating' })
    async submitRating(
        @Request() req,
        @Body() body: { storeId: number; rating: number },
    ) {
        return this.userService.submitRating(req.user.id, body.storeId, body.rating);
    }
}

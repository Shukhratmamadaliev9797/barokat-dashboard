import { Controller, Get, Param, ParseIntPipe, Query } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger';
import { ModulePermissions } from '@access-control/decorators/module-permission.decorator';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { SaleDocumentQueryDto } from './dto/sale-document-query.dto';
import {
  SaleDocumentListResponseDto,
  SaleDocumentResponseDto,
} from './dto/sale-document-response.dto';
import { SaleDocumentService } from './services/sale-document.service';
import { WorkersUserClientService } from '../workers-client/services/workers-user-client.service';
import {
  toSaleDocumentListItem,
  toSaleDocumentResponse,
} from './transformers/sale-document.transformer';
import {
  resolvePartyNameMap,
  resolveSellerNameMap,
} from './helpers/sale-document-view.helper';
import { resolveSaleTotalQuantityMap } from './helpers/sale-document-quantity.helper';

@ApiTags('Sale Documents')
@ApiBearerAuth('access-token')
@Controller('api/sale-documents')
export class SaleDocumentQueryController {
  constructor(
    @InjectDataSource()
    private readonly dataSource: DataSource,
    private readonly service: SaleDocumentService,
    private readonly workersUsers: WorkersUserClientService,
  ) {}

  @Get()
  @ApiOperation({ summary: 'List POS sale documents (P2 backend foundation)' })
  @ApiOkResponse({ type: SaleDocumentListResponseDto })
  @ModulePermissions({ module: 'sale-documents', action: 'read' })
  async findAll(
    @Query() query: SaleDocumentQueryDto,
  ): Promise<SaleDocumentListResponseDto> {
    const page = await this.service.findAll(query);
    const totalQuantityMap = await resolveSaleTotalQuantityMap({
      dataSource: this.dataSource,
      saleDocumentIds: page.results.map((doc) => Number(doc.id)),
    });
    const sellerNames = await resolveSellerNameMap({
      dataSource: this.dataSource,
      workersUsers: this.workersUsers,
      sellerIds: page.results.map((doc) => Number(doc.sellerId ?? 0)),
    });
    const partyNames = await resolvePartyNameMap({
      dataSource: this.dataSource,
      workersUsers: this.workersUsers,
      rows: page.results.map((doc) => ({
        partyType: String(doc.partyType ?? 'none'),
        partyId: Number(doc.partyId ?? 0),
      })),
    });

    const results = page.results.map((doc) => {
      const mapped = toSaleDocumentListItem(
        doc,
        page.lineCounts.get(doc.id) ?? 0,
      );
      const sellerId = Number(mapped.sellerId ?? 0);
      const sellerName =
        sellerId > 0 ? (sellerNames.get(sellerId) ?? null) : null;
      const partyType = String(mapped.partyType ?? 'none');
      const partyId = Number(mapped.partyId ?? 0);
      const partyName =
        partyType !== 'none' && partyId > 0
          ? (partyNames.get(`${partyType}:${partyId}`) ?? null)
          : null;
      const customerName = partyType === 'customer' ? partyName : null;

      return {
        ...mapped,
        sellerName,
        sellerFullName: sellerName,
        createdByName: sellerName ?? null,
        partyName,
        customerName,
        customerFullName: customerName,
        clientName: customerName,
        totalQuantity: totalQuantityMap.get(Number(mapped.id)) ?? 0,
      };
    });

    return {
      count: page.count,
      results,
      totalPages: page.totalPages,
      page: page.page,
      limit: page.limit,
    };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get sale document detail' })
  @ApiParam({ name: 'id', type: Number })
  @ApiOkResponse({ type: SaleDocumentResponseDto })
  @ModulePermissions({ module: 'sale-documents', action: 'read' })
  async findOne(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<SaleDocumentResponseDto> {
    const doc = await this.service.findOne(id);
    const sellerNameMap = await resolveSellerNameMap({
      dataSource: this.dataSource,
      workersUsers: this.workersUsers,
      sellerIds: [Number(doc.sellerId ?? 0)],
    });
    const partyNameMap = await resolvePartyNameMap({
      dataSource: this.dataSource,
      workersUsers: this.workersUsers,
      rows: [
        {
          partyType: String(doc.partyType ?? 'none'),
          partyId: Number(doc.partyId ?? 0),
        },
      ],
    });

    const mapped = toSaleDocumentResponse(doc);
    const sellerId = Number(mapped.sellerId ?? 0);
    const sellerName =
      sellerId > 0 ? (sellerNameMap.get(sellerId) ?? null) : null;
    const partyType = String(mapped.partyType ?? 'none');
    const partyId = Number(mapped.partyId ?? 0);
    const partyName =
      partyType !== 'none' && partyId > 0
        ? (partyNameMap.get(`${partyType}:${partyId}`) ?? null)
        : null;
    const customerName = partyType === 'customer' ? partyName : null;
    const totalQuantity = (doc.lines ?? [])
      .filter((line) => line.isActive !== false)
      .reduce((sum, line) => sum + Number(line.quantity ?? 0), 0);

    return {
      ...mapped,
      sellerName,
      sellerFullName: sellerName,
      createdByName: sellerName ?? null,
      partyName,
      customerName,
      customerFullName: customerName,
      clientName: customerName,
      totalQuantity,
    };
  }
}

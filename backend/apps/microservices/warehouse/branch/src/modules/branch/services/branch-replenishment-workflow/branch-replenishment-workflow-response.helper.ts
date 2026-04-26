import { BranchReplenishmentRequestResponseDto } from '../../dto/branch-replenishment-response.dto';
import { toBranchReplenishmentResponse } from '../../transformers/branch-replenishment.transformer';

export async function findReplenishmentOneResponse(
  deps: {
    findRequestOrFail: (id: number) => Promise<any>;
    findLines: (id: number) => Promise<any[]>;
  },
  id: number,
): Promise<BranchReplenishmentRequestResponseDto> {
  const request = await deps.findRequestOrFail(id);
  const lines = await deps.findLines(id);
  return toBranchReplenishmentResponse(request, lines);
}

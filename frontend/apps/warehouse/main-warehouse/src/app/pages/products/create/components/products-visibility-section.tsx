import { Checkbox, SectionContainer, Typography } from '@frontend-nx2/ui';
import type { useProductsCreateController } from '../hooks/use-products-create-controller';

type Controller = ReturnType<typeof useProductsCreateController>;

type ProductsVisibilitySectionProps = {
  controller: Controller;
  cardStyle: Record<string, string>;
};

export function ProductsVisibilitySection({
  controller,
  cardStyle,
}: ProductsVisibilitySectionProps) {
  return (
    <SectionContainer
      label="Qo'shimcha sozlamalar"
      labelTone="muted"
      containerClassName="p-5"
      containerStyle={cardStyle}
    >
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Checkbox
            name="isNewBook"
            checked={controller.isNewBook}
            onChange={controller.setIsNewBook}
          />
          <Typography variant="caption" tone="title">
            Yangi kitob
          </Typography>
        </div>

        <div className="flex items-center gap-2">
          <Checkbox
            name="hideFromWebApp"
            checked={controller.hideFromWebApp}
            onChange={controller.setHideFromWebApp}
          />
          <Typography variant="caption" tone="title">
            Website, Ilova dan o&apos;chirish
          </Typography>
        </div>

        <div className="flex items-center gap-2">
          <Checkbox
            name="isBestSeller"
            checked={controller.isBestSeller}
            onChange={controller.setIsBestSeller}
          />
          <Typography variant="caption" tone="title">
            Ko&apos;p sotilgan
          </Typography>
        </div>
      </div>
    </SectionContainer>
  );
}

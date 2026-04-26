import { FilterSelect } from '@frontend-nx2/ui';
import { INPUT_STYLE } from '../constants';
import type { LocalPreviewSettings, PreviewSize, TextAlign } from '../types';

type CheckTemplateFormLayoutFieldsProps = {
  localSettings: LocalPreviewSettings;
  onLocalSettingsChange: (
    updater: (previous: LocalPreviewSettings) => LocalPreviewSettings,
  ) => void;
};

export function CheckTemplateFormLayoutFields({
  localSettings,
  onLocalSettingsChange,
}: CheckTemplateFormLayoutFieldsProps) {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      <FilterSelect
        value={localSettings.paperSize}
        onChange={(value: string) =>
          onLocalSettingsChange((previous) => ({
            ...previous,
            paperSize: value as PreviewSize,
          }))
        }
        label="Chek kengligi"
        options={[
          { value: '58mm', label: '58mm' },
          { value: '80mm', label: '80mm' },
        ]}
        style={INPUT_STYLE}
      />
      <FilterSelect
        value={localSettings.headerAlign}
        onChange={(value: string) =>
          onLocalSettingsChange((previous) => ({
            ...previous,
            headerAlign: value as TextAlign,
          }))
        }
        label="Sarlavha joylashuvi"
        options={[
          { value: 'left', label: 'Chap' },
          { value: 'center', label: 'Markaz' },
        ]}
        style={INPUT_STYLE}
      />
      <FilterSelect
        value={localSettings.footerAlign}
        onChange={(value: string) =>
          onLocalSettingsChange((previous) => ({
            ...previous,
            footerAlign: value as TextAlign,
          }))
        }
        label="Footer joylashuvi"
        options={[
          { value: 'left', label: 'Chap' },
          { value: 'center', label: 'Markaz' },
        ]}
        style={INPUT_STYLE}
      />
      <FilterSelect
        value={localSettings.qrPosition}
        onChange={(value: string) =>
          onLocalSettingsChange((previous) => ({
            ...previous,
            qrPosition: value as 'top' | 'bottom',
          }))
        }
        label="QR joylashuvi"
        options={[
          { value: 'top', label: 'Yuqorida' },
          { value: 'bottom', label: 'Pastda' },
        ]}
        style={INPUT_STYLE}
      />
    </div>
  );
}

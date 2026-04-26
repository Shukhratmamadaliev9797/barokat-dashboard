import { ContainerCard, ModalLayout, SectionContainer, Typography } from '@frontend-nx2/ui';
import type { ContactMessageRow } from '../hooks/use-extra-requests-page';
import {
  formatDate,
  panelStyle,
  statusView,
} from '../utils/extra-requests-page.utils';

type Props = {
  request: ContactMessageRow | null;
  onClose: () => void;
};

export function ExtraRequestsDetailsModal({ request, onClose }: Props) {
  return (
    <ModalLayout
      isOpen={request !== null}
      onClose={onClose}
      title="So'rov tafsilotlari"
      width="48rem"
    >
      {request ? (
        <div className="space-y-3">
          <SectionContainer
            label="Asosiy ma'lumot"
            containerClassName="p-3"
            containerStyle={panelStyle}
          >
            <div className="grid gap-3 sm:grid-cols-2">
              <ContainerCard className="gap-1" style={panelStyle}>
                <Typography variant="caption" tone="muted">
                  So'rov ID
                </Typography>
                <Typography as="div" variant="body" tone="title">
                  {request.id}
                </Typography>
              </ContainerCard>
              <ContainerCard className="gap-1" style={panelStyle}>
                <Typography variant="caption" tone="muted">
                  Status
                </Typography>
                <Typography as="div" variant="body" tone="title">
                  {statusView(request.status).label}
                </Typography>
              </ContainerCard>
              <ContainerCard className="gap-1" style={panelStyle}>
                <Typography variant="caption" tone="muted">
                  Mijoz
                </Typography>
                <Typography as="div" variant="body" tone="title">
                  {request.customerName}
                </Typography>
              </ContainerCard>
              <ContainerCard className="gap-1" style={panelStyle}>
                <Typography variant="caption" tone="muted">
                  Sana
                </Typography>
                <Typography as="div" variant="body" tone="title">
                  {formatDate(request.createdAt)}
                </Typography>
              </ContainerCard>
              <ContainerCard className="gap-1" style={panelStyle}>
                <Typography variant="caption" tone="muted">
                  Telefon
                </Typography>
                <Typography as="div" variant="body" tone="title">
                  {request.telephone}
                </Typography>
              </ContainerCard>
              <ContainerCard className="gap-1" style={panelStyle}>
                <Typography variant="caption" tone="muted">
                  Email
                </Typography>
                <Typography as="div" variant="body" tone="title">
                  {request.email}
                </Typography>
              </ContainerCard>
            </div>
          </SectionContainer>

          <SectionContainer label="Xabar" containerClassName="p-3" containerStyle={panelStyle}>
            <ContainerCard className="gap-1" style={panelStyle}>
              <Typography as="div" variant="body" tone="title">
                {request.message}
              </Typography>
            </ContainerCard>
          </SectionContainer>
        </div>
      ) : null}
    </ModalLayout>
  );
}

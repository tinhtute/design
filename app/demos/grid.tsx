'use client';

import { Grid, GridItem } from '@/components/ui/grid';
import { LayerCard } from '@/components/ui/layer-card';
import { PageContainer } from '@/components/ui/page-container';
import { Text } from '@/components/ui/text';

export const notes =
  'Responsive layout grid with preset column variants (`2up`, `3up`, `4up`, `2-1`…) and `gap` sizes. Place each cell in `GridItem`; columns collapse at smaller breakpoints. The second example is the page layout grid: `PageContainer` (1400px max, 24/32/40px page padding, section rhythm) leading with `variant="hero"` (1.1fr / 1fr from `lg`).';

export const deps = ['layer-card', 'page-container', 'text'];

export function Demo() {
  return (
    <>
      <Grid variant="3up" gap="sm">
        <GridItem>
          <LayerCard>
            <Text>Workers — 12 deployed</Text>
          </LayerCard>
        </GridItem>
        <GridItem>
          <LayerCard>
            <Text>KV namespaces — 4</Text>
          </LayerCard>
        </GridItem>
        <GridItem>
          <LayerCard>
            <Text>R2 buckets — 7</Text>
          </LayerCard>
        </GridItem>
      </Grid>
      <PageContainer data-demo="page-container">
        <Grid variant="hero" data-demo="hero">
          <GridItem>
            <LayerCard>
              <Text>Requests — 1.2M today</Text>
            </LayerCard>
          </GridItem>
          <GridItem>
            <LayerCard>
              <Text>Errors — 0.04%</Text>
            </LayerCard>
          </GridItem>
        </Grid>
      </PageContainer>
    </>
  );
}

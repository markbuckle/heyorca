import { FeedbackCard, Hero, ProductPreviewCard, SiteFooter } from '@heyorca/ui';

import { LandingHeader } from '@/components/LandingHeader';
import {
  footerTagline,
  heroCopy,
  latestFeedback,
  previewPosts,
  previewWeek,
} from '@/fixtures/landing';
import { footerColumns, legalLinks } from '@/fixtures/navigation';
import { networkName } from '@/fixtures/networks';
import { toPreviewDays } from '@/lib/posts';

import * as styles from './page.css';

const feedbackPost = previewPosts.data.find((post) => post.id === latestFeedback.postId);

export default function LandingPage() {
  return (
    <div className={styles.page}>
      <LandingHeader />
      <main>
        <Hero
          id="top"
          {...heroCopy}
          title={
            <>
              The social media tool your team and clients will <em>actually</em> love
            </>
          }
          preview={
            <ProductPreviewCard
              title={previewWeek.title}
              workspace={previewWeek.workspace}
              days={toPreviewDays(previewPosts.data, previewWeek.days)}
            />
          }
          feedback={
            feedbackPost && (
              <FeedbackCard
                source={latestFeedback.source}
                time={latestFeedback.time}
                quote={latestFeedback.quote}
                postTitle={feedbackPost.title}
                networkName={networkName(feedbackPost.network)}
                status={feedbackPost.status}
                outcome={latestFeedback.outcome}
              />
            )
          }
        />
      </main>
      <SiteFooter tagline={footerTagline} columns={footerColumns} legalLinks={legalLinks} />
    </div>
  );
}

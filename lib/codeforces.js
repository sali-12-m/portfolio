import { site } from "@/data/site";

const PAGE_SIZE = 1000;
const MAX_SUBMISSIONS = 50000;

async function fetchAllSubmissions(handle) {
  const all = [];
  let from = 1;

  while (from <= MAX_SUBMISSIONS) {
    const res = await fetch(
      `https://codeforces.com/api/user.status?handle=${encodeURIComponent(handle)}&from=${from}&count=${PAGE_SIZE}`,
      {
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(7000),
      }
    );

    if (!res.ok) {
      return all.length > 0 ? all : null;
    }

    const json = await res.json().catch(() => null);
    if (json?.status !== "OK" || !Array.isArray(json.result)) {
      return all.length > 0 ? all : null;
    }

    all.push(...json.result);

    if (json.result.length < PAGE_SIZE) {
      break;
    }

    from += PAGE_SIZE;
  }

  return all;
}

export async function getCodeforcesStats(rawHandle) {
  const handle = (
    rawHandle ||
    process.env.CODEFORCES_HANDLE ||
    site.codeforcesHandle ||
    "salimm"
  ).trim();

  const baselineSolved =
    typeof site.codeforcesBaselineSolved === "number"
      ? site.codeforcesBaselineSolved
      : null;

  const profileUrl = `https://codeforces.com/profile/${encodeURIComponent(handle)}`;
  const fallback = {
    handle,
    profileUrl,
    solvedCount: baselineSolved,
    rating: null,
    maxRating: null,
    rank: null,
    maxRank: null,
    totalSubmissions: null,
    acceptedSubmissions: null,
    firstYear: null,
    topTags: [],
  };

  if (!handle) return fallback;

  try {
    const [infoRes, submissions] = await Promise.all([
      fetch(
        `https://codeforces.com/api/user.info?handles=${encodeURIComponent(handle)}`,
        {
          next: { revalidate: 3600 },
          signal: AbortSignal.timeout(5000),
        }
      ),
      fetchAllSubmissions(handle),
    ]);

    let userInfo = null;
    if (infoRes.ok) {
      const infoJson = await infoRes.json().catch(() => null);
      if (infoJson?.status === "OK" && Array.isArray(infoJson.result)) {
        userInfo = infoJson.result[0] || null;
      }
    }

    let solvedCount = baselineSolved;
    let totalSubmissions = null;
    let acceptedSubmissions = null;
    let firstYear = null;
    let topTags = [];

    if (Array.isArray(submissions)) {
      totalSubmissions = submissions.length;
      let accepted = 0;
      let earliestSec = Infinity;
      const solvedSet = new Set();
      const tagCounts = new Map();

      for (const sub of submissions) {
        if (
          typeof sub?.creationTimeSeconds === "number" &&
          sub.creationTimeSeconds < earliestSec
        ) {
          earliestSec = sub.creationTimeSeconds;
        }

        if (sub?.verdict !== "OK" || !sub.problem) continue;
        accepted += 1;

        const key = `${sub.problem.contestId ?? "gym"}-${sub.problem.index ?? ""}-${sub.problem.name ?? ""}`;
        if (solvedSet.has(key)) continue;
        solvedSet.add(key);

        if (Array.isArray(sub.problem.tags)) {
          for (const tag of sub.problem.tags) {
            tagCounts.set(tag, (tagCounts.get(tag) || 0) + 1);
          }
        }
      }

      solvedCount =
        baselineSolved != null
          ? Math.max(solvedSet.size, baselineSolved)
          : solvedSet.size;
      acceptedSubmissions = accepted;
      if (Number.isFinite(earliestSec)) {
        firstYear = new Date(earliestSec * 1000).getUTCFullYear();
      }
      topTags = Array.from(tagCounts.entries())
        .sort((a, b) => b[1] - a[1])
        .slice(0, 4)
        .map(([tag]) => tag);
    }

    return {
      handle: userInfo?.handle || handle,
      profileUrl,
      solvedCount,
      rating: typeof userInfo?.rating === "number" ? userInfo.rating : null,
      maxRating: typeof userInfo?.maxRating === "number" ? userInfo.maxRating : null,
      rank: userInfo?.rank || null,
      maxRank: userInfo?.maxRank || null,
      totalSubmissions,
      acceptedSubmissions,
      firstYear,
      topTags,
    };
  } catch (error) {
    console.error("Failed to fetch Codeforces stats:", error);
    return fallback;
  }
}

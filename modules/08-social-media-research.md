# 社媒调研（2号）

上游 ScrapeCreators/social-media-research-skills，MIT。扒爆款帖、评论区、竞品、广告库。**要 SCRAPECREATORS_API_KEY**，技能本身免费、数据接口是付费服务（last30days 文档称有 10k 免费调用额度，以官网为准）。没 Key 时用自家 AnySearch/浏览器兜底。

用法：先查要不要 Key/付费，再跑；结果带出处、数字实测，不编。

## 三语言实现（我们重写：爆款分 = 互动量 / 粉丝量，超阈值标记）

### Python
```python
def score(items, days=30):
    seen, out = set(), []
    for it in sorted(items, key=lambda x: -x.get("engagement", 0)):
        k = it["url"].split("?")[0]
        if k in seen or it.get("age_days", 0) > days: continue
        seen.add(k); out.append({**it, "outlier": it.get("engagement",0)/max(it.get("followers",1),1)})
    return out
```

### Rust
```rust
use std::collections::HashSet;
#[derive(Clone)] struct Item { url: String, engagement: f64, followers: f64, age_days: u32 }
fn score(mut items: Vec<Item>, days: u32) -> Vec<(Item, f64)> {
    items.sort_by(|a,b| b.engagement.partial_cmp(&a.engagement).unwrap());
    let mut seen = HashSet::new();
    items.into_iter().filter(|i| i.age_days <= days && seen.insert(i.url.split('?').next().unwrap().to_string()))
        .map(|i| { let s = i.engagement / i.followers.max(1.0); (i, s) }).collect()
}
```

### C++
```cpp
#include <bits/stdc++.h>
struct Item { std::string url; double engagement=0, followers=1; int age_days=0; };
std::vector<std::pair<Item,double>> score(std::vector<Item> v, int days=30) {
    std::sort(v.begin(), v.end(), [](auto&a,auto&b){return a.engagement>b.engagement;});
    std::unordered_set<std::string> seen; std::vector<std::pair<Item,double>> out;
    for (auto &i : v) { auto k=i.url.substr(0,i.url.find('?'));
        if (i.age_days<=days && seen.insert(k).second) out.push_back({i, i.engagement/std::max(i.followers,1.0)}); }
    return out;
}
```

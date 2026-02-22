---
date: '2026-02-22T11:46:20+05:30'
title: 'Cheatsheet'
---

## Index Operations

### Create Index
```elasticsearch {filename="elasticsearch"}
PUT /my_index
{
  "settings": {
    "number_of_shards": 1,
    "number_of_replicas": 1
  }
}
```

### Delete Index
```elasticsearch {filename="elasticsearch"}
DELETE /my_index
```

### Check if Index Exists
```elasticsearch {filename="elasticsearch"}
HEAD /my_index
```

### Get Index Mapping
```elasticsearch {filename="elasticsearch"}
GET /my_index/_mapping
```

## Mappings and Templates

### Create Index with Mapping
```elasticsearch {filename="elasticsearch"}
PUT /my_index
{
  "mappings": {
    "properties": {
      "name": { "type": "text" },
      "age": { "type": "integer" },
      "email": { "type": "keyword" },
      "created_at": { "type": "date" },
      "location": { "type": "geo_point" }
    }
  }
}
```

### Add Field to Existing Mapping
```elasticsearch {filename="elasticsearch"}
PUT /my_index/_mapping
{
  "properties": {
    "new_field": {
      "type": "text"
    }
  }
}
```

### Create Index Template
```elasticsearch {filename="elasticsearch"}
PUT /_index_template/my_template
{
  "index_patterns": ["logs-*"],
  "template": {
    "settings": {
      "number_of_shards": 1,
      "number_of_replicas": 1
    },
    "mappings": {
      "properties": {
        "timestamp": { "type": "date" },
        "message": { "type": "text" },
        "level": { "type": "keyword" }
      }
    }
  }
}
```

### Get Index Template
```elasticsearch {filename="elasticsearch"}
GET /_index_template/my_template
```

### Delete Index Template
```elasticsearch {filename="elasticsearch"}
DELETE /_index_template/my_template
```

### Create Component Template
```elasticsearch {filename="elasticsearch"}
PUT /_component_template/my_component
{
  "template": {
    "mappings": {
      "properties": {
        "timestamp": {
          "type": "date"
        }
      }
    }
  }
}
```

### List All Templates
```elasticsearch {filename="elasticsearch"}
GET /_index_template
```

## Document Operations

### Index a Document
```elasticsearch {filename="elasticsearch"}
POST /my_index/_doc
{
  "name": "John Doe",
  "age": 30,
  "email": "john@example.com"
}
```

### Index with Specific ID
```elasticsearch {filename="elasticsearch"}
PUT /my_index/_doc/1
{
  "name": "Jane Doe",
  "age": 28
}
```

### Get Document by ID
```elasticsearch {filename="elasticsearch"}
GET /my_index/_doc/1
```

### Update Document
```elasticsearch {filename="elasticsearch"}
POST /my_index/_update/1
{
  "doc": {
    "age": 31
  }
}
```

### Delete Document
```elasticsearch {filename="elasticsearch"}
DELETE /my_index/_doc/1
```

### Bulk Operations
```elasticsearch {filename="elasticsearch"}
POST /_bulk
{ "index": { "_index": "my_index", "_id": "1" } }
{ "name": "Alice", "age": 25 }
{ "index": { "_index": "my_index", "_id": "2" } }
{ "name": "Bob", "age": 30 }
{ "delete": { "_index": "my_index", "_id": "3" } }
```

## Search Queries

### Basic Search (All Documents)
```elasticsearch {filename="elasticsearch"}
GET /my_index/_search
```

### Search with Size Limit
```elasticsearch {filename="elasticsearch"}
GET /my_index/_search?size=10
```

### Search with Size and From (Pagination)
```elasticsearch {filename="elasticsearch"}
GET /my_index/_search
{
  "from": 0,
  "size": 20,
  "query": {
    "match_all": {}
  }
}
```

### Match Query
```elasticsearch {filename="elasticsearch"}
GET /my_index/_search
{
  "query": {
    "match": {
      "name": "John"
    }
  }
}
```

### Match Multiple Fields (Multi-Match)
```elasticsearch {filename="elasticsearch"}
GET /my_index/_search
{
  "query": {
    "multi_match": {
      "query": "search text",
      "fields": ["name", "email", "description"]
    }
  }
}
```

### Multi-Match with Boosting
```elasticsearch {filename="elasticsearch"}
GET /my_index/_search
{
  "query": {
    "multi_match": {
      "query": "search text",
      "fields": ["name^3", "email^2", "description"]
    }
  }
}
```

### Term Query (Exact Match)
```elasticsearch {filename="elasticsearch"}
GET /my_index/_search
{
  "query": {
    "term": {
      "status": "active"
    }
  }
}
```

### Terms Query (Match Any)
```elasticsearch {filename="elasticsearch"}
GET /my_index/_search
{
  "query": {
    "terms": {
      "status": ["active", "pending", "approved"]
    }
  }
}
```

### Range Query
```elasticsearch {filename="elasticsearch"}
GET /my_index/_search
{
  "query": {
    "range": {
      "age": {
        "gte": 18,
        "lte": 65
      }
    }
  }
}
```

### Date Range Query
```elasticsearch {filename="elasticsearch"}
GET /my_index/_search
{
  "query": {
    "range": {
      "created_at": {
        "gte": "2024-01-01",
        "lte": "2024-12-31",
        "format": "yyyy-MM-dd"
      }
    }
  }
}
```

### Bool Query (Combining Conditions)
```elasticsearch {filename="elasticsearch"}
GET /my_index/_search
{
  "query": {
    "bool": {
      "must": [
        { "match": { "name": "John" } }
      ],
      "filter": [
        { "range": { "age": { "gte": 18 } } }
      ],
      "should": [
        { "term": { "status": "active" } }
      ],
      "must_not": [
        { "term": { "deleted": true } }
      ]
    }
  }
}
```

### Wildcard Query
```elasticsearch {filename="elasticsearch"}
GET /my_index/_search
{
  "query": {
    "wildcard": {
      "name": "Joh*"
    }
  }
}
```

### Prefix Query
```elasticsearch {filename="elasticsearch"}
GET /my_index/_search
{
  "query": {
    "prefix": {
      "name": "Jo"
    }
  }
}
```

### Fuzzy Query (Typo Tolerance)
```elasticsearch {filename="elasticsearch"}
GET /my_index/_search
{
  "query": {
    "fuzzy": {
      "name": {
        "value": "Jhon",
        "fuzziness": "AUTO"
      }
    }
  }
}
```

### Exists Query (Field Has Value)
```elasticsearch {filename="elasticsearch"}
GET /my_index/_search
{
  "query": {
    "exists": {
      "field": "email"
    }
  }
}
```

## Sorting and Filtering

### Sort Results
```elasticsearch {filename="elasticsearch"}
GET /my_index/_search
{
  "query": { "match_all": {} },
  "sort": [
    { "age": "desc" },
    { "name.keyword": "asc" }
  ]
}
```

### Source Filtering (Return Specific Fields)
```elasticsearch {filename="elasticsearch"}
GET /my_index/_search
{
  "query": { "match_all": {} },
  "_source": ["name", "email"]
}
```

### Exclude Fields from Source
```elasticsearch {filename="elasticsearch"}
GET /my_index/_search
{
  "query": { "match_all": {} },
  "_source": {
    "excludes": ["internal_id", "metadata"]
  }
}
```

## Aggregations

### Terms Aggregation (Group By)
```elasticsearch {filename="elasticsearch"}
GET /my_index/_search
{
  "size": 0,
  "aggs": {
    "status_counts": {
      "terms": {
        "field": "status.keyword"
      }
    }
  }
}
```

### Stats Aggregation
```elasticsearch {filename="elasticsearch"}
GET /my_index/_search
{
  "size": 0,
  "aggs": {
    "age_stats": {
      "stats": {
        "field": "age"
      }
    }
  }
}
```

### Date Histogram
```elasticsearch {filename="elasticsearch"}
GET /my_index/_search
{
  "size": 0,
  "aggs": {
    "sales_over_time": {
      "date_histogram": {
        "field": "created_at",
        "calendar_interval": "month"
      }
    }
  }
}
```

### Nested Aggregations
```elasticsearch {filename="elasticsearch"}
GET /my_index/_search
{
  "size": 0,
  "aggs": {
    "by_status": {
      "terms": {
        "field": "status.keyword"
      },
      "aggs": {
        "avg_age": {
          "avg": {
            "field": "age"
          }
        }
      }
    }
  }
}
```

## Count and Analysis

### Count Documents
```elasticsearch {filename="elasticsearch"}
GET /my_index/_count
```

### Count with Query
```elasticsearch {filename="elasticsearch"}
GET /my_index/_count
{
  "query": {
    "match": {
      "status": "active"
    }
  }
}
```

### Analyze Text
```elasticsearch {filename="elasticsearch"}
POST /_analyze
{
  "analyzer": "standard",
  "text": "The quick brown fox"
}
```

## CAT APIs (Tabular Format)

### List All Indices (Verbose)
```elasticsearch {filename="elasticsearch"}
GET /_cat/indices?v
```

### List Indices with Specific Columns
```elasticsearch {filename="elasticsearch"}
GET /_cat/indices?v&h=index,health,status,docs.count,store.size&s=docs.count:desc
```

### List Indices (JSON Format)
```elasticsearch {filename="elasticsearch"}
GET /_cat/indices?format=json
```

### List Indices Matching Pattern
```elasticsearch {filename="elasticsearch"}
GET /_cat/indices/my_index*?v&s=index
```

### Show Aliases
```elasticsearch {filename="elasticsearch"}
GET /_cat/aliases?v
```

### Show Aliases for Specific Index
```elasticsearch {filename="elasticsearch"}
GET /_cat/aliases/my_index?v
```

### Show All Shards
```elasticsearch {filename="elasticsearch"}
GET /_cat/shards?v
```

### Show Shards for Specific Index
```elasticsearch {filename="elasticsearch"}
GET /_cat/shards/my_index?v&s=state
```

### Show Unassigned Shards
```elasticsearch {filename="elasticsearch"}
GET /_cat/shards?v&h=index,shard,prirep,state,unassigned.reason&s=state
```

### Show Nodes
```elasticsearch {filename="elasticsearch"}
GET /_cat/nodes?v
```

### Show Node Details
```elasticsearch {filename="elasticsearch"}
GET /_cat/nodes?v&h=name,ip,heap.percent,ram.percent,cpu,load_1m,node.role
```

### Show Node Allocation
```elasticsearch {filename="elasticsearch"}
GET /_cat/allocation?v
```

### Show Thread Pools
```elasticsearch {filename="elasticsearch"}
GET /_cat/thread_pool?v
```

### Show Thread Pools (Specific)
```elasticsearch {filename="elasticsearch"}
GET /_cat/thread_pool/search?v&h=node_name,name,active,queue,rejected
```

### Show Segments
```elasticsearch {filename="elasticsearch"}
GET /_cat/segments?v
```

### Show Count Per Index
```elasticsearch {filename="elasticsearch"}
GET /_cat/count?v
```

### Show Count for Specific Index
```elasticsearch {filename="elasticsearch"}
GET /_cat/count/my_index?v
```

### Show Recovery Status
```elasticsearch {filename="elasticsearch"}
GET /_cat/recovery?v
```

### Show Health Status
```elasticsearch {filename="elasticsearch"}
GET /_cat/health?v
```

### Show Pending Tasks
```elasticsearch {filename="elasticsearch"}
GET /_cat/pending_tasks?v
```

### Show Templates
```elasticsearch {filename="elasticsearch"}
GET /_cat/templates?v
```

### Show Repositories (Snapshots)
```elasticsearch {filename="elasticsearch"}
GET /_cat/repositories?v
```

### Show Snapshots
```elasticsearch {filename="elasticsearch"}
GET /_cat/snapshots/my_repository?v
```

### Show Master Node
```elasticsearch {filename="elasticsearch"}
GET /_cat/master?v
```

### Show Fielddata
```elasticsearch {filename="elasticsearch"}
GET /_cat/fielddata?v&h=node,field,size
```

### Show Plugins
```elasticsearch {filename="elasticsearch"}
GET /_cat/plugins?v
```

## Cluster and Index Management

### Cluster Health
```elasticsearch {filename="elasticsearch"}
GET /_cluster/health
```

### Cluster Health (Detailed)
```elasticsearch {filename="elasticsearch"}
GET /_cluster/health?level=indices
```

### Cluster Stats
```elasticsearch {filename="elasticsearch"}
GET /_cluster/stats
```

### Cluster Settings
```elasticsearch {filename="elasticsearch"}
GET /_cluster/settings
```

### Update Cluster Settings
```elasticsearch {filename="elasticsearch"}
PUT /_cluster/settings
{
  "transient": {
    "cluster.routing.allocation.enable": "all"
  }
}
```

### Index Stats
```elasticsearch {filename="elasticsearch"}
GET /my_index/_stats
```

### Index Settings
```elasticsearch {filename="elasticsearch"}
GET /my_index/_settings
```

### Update Index Settings
```elasticsearch {filename="elasticsearch"}
PUT /my_index/_settings
{
  "index": {
    "number_of_replicas": 2
  }
}
```

### Refresh Index
```elasticsearch {filename="elasticsearch"}
POST /my_index/_refresh
```

### Flush Index
```elasticsearch {filename="elasticsearch"}
POST /my_index/_flush
```

### Force Merge
```elasticsearch {filename="elasticsearch"}
POST /my_index/_forcemerge?max_num_segments=1
```

### Clear Cache
```elasticsearch {filename="elasticsearch"}
POST /my_index/_cache/clear
```

### Open Index
```elasticsearch {filename="elasticsearch"}
POST /my_index/_open
```

### Close Index
```elasticsearch {filename="elasticsearch"}
POST /my_index/_close
```

### Reindex
```elasticsearch {filename="elasticsearch"}
POST /_reindex
{
  "source": {
    "index": "old_index"
  },
  "dest": {
    "index": "new_index"
  }
}
```

### Reindex with Query
```elasticsearch {filename="elasticsearch"}
POST /_reindex
{
  "source": {
    "index": "old_index",
    "query": {
      "match": {
        "status": "active"
      }
    }
  },
  "dest": {
    "index": "new_index"
  }
}
```

## Aliases

### Create Alias
```elasticsearch {filename="elasticsearch"}
POST /_aliases
{
  "actions": [
    {
      "add": {
        "index": "my_index",
        "alias": "my_alias"
      }
    }
  ]
}
```

### Remove Alias
```elasticsearch {filename="elasticsearch"}
POST /_aliases
{
  "actions": [
    {
      "remove": {
        "index": "my_index",
        "alias": "my_alias"
      }
    }
  ]
}
```

### Switch Alias (Atomic)
```elasticsearch {filename="elasticsearch"}
POST /_aliases
{
  "actions": [
    { "remove": { "index": "old_index", "alias": "my_alias" } },
    { "add": { "index": "new_index", "alias": "my_alias" } }
  ]
}
```

### Get Aliases
```elasticsearch {filename="elasticsearch"}
GET /_aliases
```

### Get Alias for Index
```elasticsearch {filename="elasticsearch"}
GET /my_index/_alias
```

## Node Management

### Node Stats
```elasticsearch {filename="elasticsearch"}
GET /_nodes/stats
```

### Node Info
```elasticsearch {filename="elasticsearch"}
GET /_nodes
```

### Hot Threads
```elasticsearch {filename="elasticsearch"}
GET /_nodes/hot_threads
```

### Task Management
```elasticsearch {filename="elasticsearch"}
GET /_tasks
```

### Cancel Task
```elasticsearch {filename="elasticsearch"}
POST /_tasks/node_id:task_id/_cancel
```

## Troubleshooting Queries

### Find Large Indices
```elasticsearch {filename="elasticsearch"}
GET /_cat/indices?v&h=index,store.size,pri.store.size&s=store.size:desc
```

### Find Indices by Document Count
```elasticsearch {filename="elasticsearch"}
GET /_cat/indices?v&h=index,docs.count,docs.deleted&s=docs.count:desc
```

### Check Disk Usage by Node
```elasticsearch {filename="elasticsearch"}
GET /_cat/allocation?v&h=node,disk.indices,disk.used,disk.avail,disk.percent
```

### Find Slow Queries (From Logs)
```elasticsearch {filename="elasticsearch"}
GET /my_index/_search
{
  "profile": true,
  "query": {
    "match": {
      "field": "value"
    }
  }
}
```

### Explain Query
```elasticsearch {filename="elasticsearch"}
GET /my_index/_explain/1
{
  "query": {
    "match": {
      "name": "John"
    }
  }
}
```

### Validate Query
```elasticsearch {filename="elasticsearch"}
GET /my_index/_validate/query?explain=true
{
  "query": {
    "match": {
      "name": "John"
    }
  }
}
```

### Check Shard Distribution
```elasticsearch {filename="elasticsearch"}
GET /_cat/shards?v&h=index,shard,prirep,state,docs,store,node&s=index,shard
```

### Find Relocating Shards
```elasticsearch {filename="elasticsearch"}
GET /_cat/shards?v&h=index,shard,prirep,state,node&s=state
```

### Check Circuit Breakers
```elasticsearch {filename="elasticsearch"}
GET /_nodes/stats/breaker
```

### Check JVM Memory
```elasticsearch {filename="elasticsearch"}
GET /_nodes/stats/jvm?human
```

## Performance and Monitoring

### Search with Timeout
```elasticsearch {filename="elasticsearch"}
GET /my_index/_search?timeout=1s
{
  "query": {
    "match_all": {}
  }
}
```

### Get Index Segments Info
```elasticsearch {filename="elasticsearch"}
GET /my_index/_segments
```

### Check Fielddata Memory
```elasticsearch {filename="elasticsearch"}
GET /_cat/fielddata?v&h=node,field,size&s=size:desc
```

### Check Request Cache
```elasticsearch {filename="elasticsearch"}
GET /_stats/request_cache
```

### Check Query Cache
```elasticsearch {filename="elasticsearch"}
GET /_stats/query_cache
```

### Clear Request Cache
```elasticsearch {filename="elasticsearch"}
POST /my_index/_cache/clear?request=true
```

### Clear Query Cache
```elasticsearch {filename="elasticsearch"}
POST /my_index/_cache/clear?query=true
```

### Search with Preference (For Testing)
```elasticsearch {filename="elasticsearch"}
GET /my_index/_search?preference=_local
{
  "query": {
    "match_all": {}
  }
}
```

## Useful Combinations

### Get Unassigned Shards with Reason
```elasticsearch {filename="elasticsearch"}
GET /_cat/shards?v&h=index,shard,prirep,state,unassigned.reason&s=state
```

### Find Indices Older Than X Days
```elasticsearch {filename="elasticsearch"}
GET /_cat/indices?v&h=index,creation.date.string&s=creation.date
```

### Check Disk Space Per Node
```elasticsearch {filename="elasticsearch"}
GET /_cat/nodes?v&h=name,disk.used_percent,disk.used,disk.total&s=disk.used_percent:desc
```

### Find Red/Yellow Indices
```elasticsearch {filename="elasticsearch"}
GET /_cat/indices?v&health=yellow
```

```elasticsearch {filename="elasticsearch"}
GET /_cat/indices?v&health=red
```

### Get Shard Size
```elasticsearch {filename="elasticsearch"}
GET /_cat/shards/my_index?v&h=shard,prirep,store&s=store:desc
```

### List Indices by Creation Date
```elasticsearch {filename="elasticsearch"}
GET /_cat/indices?v&h=index,creation.date.string&s=creation.date:desc
```

### Show Only Primary Shards
```elasticsearch {filename="elasticsearch"}
GET /_cat/shards?v&h=index,shard,prirep,state,docs,store,node&s=index
```
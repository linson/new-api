/*
Copyright (C) 2025 QuantumNous

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU Affero General Public License as
published by the Free Software Foundation, either version 3 of the
License, or (at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License
along with this program. If not, see <https://www.gnu.org/licenses/>.

For commercial licensing, please contact support@quantumnous.com
*/

import React, { useContext, useState, useMemo, useEffect } from 'react';
import {
  Typography,
  Tag,
  Input,
  Collapse,
  Table,
  Tabs,
  TabPane,
  Toast,
  Tooltip,
} from '@douyinfe/semi-ui';
import { IconSearch, IconCopy } from '@douyinfe/semi-icons';
import { StatusContext } from '../../context/Status';
import { useTranslation } from 'react-i18next';
import { copy } from '../../helpers';

const { Title, Text, Paragraph } = Typography;

const methodColors = {
  GET: 'green',
  POST: 'blue',
  PUT: 'orange',
  DELETE: 'red',
  PATCH: 'cyan',
};

const MethodTag = ({ method }) => (
  <Tag
    color={methodColors[method] || 'grey'}
    size='small'
    style={{
      fontWeight: 700,
      fontFamily: 'monospace',
      minWidth: 56,
      textAlign: 'center',
    }}
  >
    {method}
  </Tag>
);

const CodeBlock = ({ children, language = 'bash' }) => {
  const handleCopy = async () => {
    const ok = await copy(children);
    if (ok) Toast.success({ content: 'Copied', duration: 1 });
  };
  return (
    <div style={{ position: 'relative', marginBottom: 12 }}>
      <pre
        style={{
          background: 'var(--semi-color-fill-0)',
          borderRadius: 8,
          padding: '12px 16px',
          overflow: 'auto',
          fontSize: 13,
          lineHeight: 1.6,
          fontFamily: "'Fira Code', 'Cascadia Code', Menlo, monospace",
          border: '1px solid var(--semi-color-border)',
        }}
      >
        <code>{children}</code>
      </pre>
      <Tooltip content='Copy'>
        <IconCopy
          style={{
            position: 'absolute',
            top: 8,
            right: 8,
            cursor: 'pointer',
            color: 'var(--semi-color-text-2)',
          }}
          onClick={handleCopy}
        />
      </Tooltip>
    </div>
  );
};

const ParamTable = ({ params }) => {
  if (!params || params.length === 0) return null;
  const columns = [
    {
      title: 'Parameter',
      dataIndex: 'name',
      render: (text, record) => (
        <span>
          <code
            style={{
              background: 'var(--semi-color-fill-0)',
              padding: '1px 6px',
              borderRadius: 4,
              fontFamily: 'monospace',
              fontSize: 13,
            }}
          >
            {text}
          </code>
          {record.required && (
            <Text type='danger' size='small' style={{ marginLeft: 4 }}>
              *
            </Text>
          )}
        </span>
      ),
    },
    { title: 'Type', dataIndex: 'type', width: 100 },
    { title: 'Description', dataIndex: 'description' },
  ];
  return (
    <Table
      columns={columns}
      dataSource={params}
      pagination={false}
      size='small'
      style={{ marginBottom: 12 }}
      rowKey='name'
    />
  );
};

// ---- API data definitions ----

const apiSections = [
  {
    key: 'auth',
    titleKey: '认证',
    descriptionKey: 'API 认证说明',
    isIntro: true,
  },
  {
    key: 'models',
    titleKey: '模型',
    endpoints: [
      {
        method: 'GET',
        path: '/v1/models',
        descKey: '列出所有可用模型',
        auth: 'Token',
        response: `{
  "object": "list",
  "data": [
    {
      "id": "gpt-4o",
      "object": "model",
      "created": 1686935002,
      "owned_by": "openai"
    }
  ]
}`,
      },
      {
        method: 'GET',
        path: '/v1/models/:model',
        descKey: '获取模型详情',
        auth: 'Token',
        params: [
          {
            name: 'model',
            type: 'string',
            required: true,
            description: 'Model ID',
          },
        ],
      },
    ],
  },
  {
    key: 'chat',
    titleKey: '对话补全',
    endpoints: [
      {
        method: 'POST',
        path: '/v1/chat/completions',
        descKey: '创建对话补全（OpenAI兼容）',
        auth: 'Token',
        params: [
          {
            name: 'model',
            type: 'string',
            required: true,
            description: 'Model ID, e.g. gpt-4o',
          },
          {
            name: 'messages',
            type: 'array',
            required: true,
            description: 'Messages array',
          },
          {
            name: 'stream',
            type: 'boolean',
            required: false,
            description: 'Enable streaming',
          },
          {
            name: 'temperature',
            type: 'number',
            required: false,
            description: 'Sampling temperature (0~2)',
          },
          {
            name: 'max_tokens',
            type: 'integer',
            required: false,
            description: 'Max output tokens',
          },
          {
            name: 'top_p',
            type: 'number',
            required: false,
            description: 'Nucleus sampling',
          },
        ],
        requestExample: `curl -X POST {baseUrl}/v1/chat/completions \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer sk-xxx" \\
  -d '{
    "model": "gpt-4o",
    "messages": [
      {"role": "system", "content": "You are a helpful assistant."},
      {"role": "user", "content": "Hello!"}
    ],
    "stream": false
  }'`,
        response: `{
  "id": "chatcmpl-xxx",
  "object": "chat.completion",
  "created": 1677652288,
  "model": "gpt-4o",
  "choices": [{
    "index": 0,
    "message": {"role": "assistant", "content": "Hello! How can I help you?"},
    "finish_reason": "stop"
  }],
  "usage": {
    "prompt_tokens": 9,
    "completion_tokens": 12,
    "total_tokens": 21
  }
}`,
      },
      {
        method: 'POST',
        path: '/v1/completions',
        descKey: '创建文本补全',
        auth: 'Token',
        params: [
          {
            name: 'model',
            type: 'string',
            required: true,
            description: 'Model ID',
          },
          {
            name: 'prompt',
            type: 'string',
            required: true,
            description: 'Input prompt',
          },
          {
            name: 'max_tokens',
            type: 'integer',
            required: false,
            description: 'Max output tokens',
          },
        ],
      },
    ],
  },
  {
    key: 'responses',
    titleKey: 'Responses',
    endpoints: [
      {
        method: 'POST',
        path: '/v1/responses',
        descKey: '创建 OpenAI Responses（新版格式）',
        auth: 'Token',
        params: [
          {
            name: 'model',
            type: 'string',
            required: true,
            description: 'Model ID',
          },
          {
            name: 'input',
            type: 'string|array',
            required: true,
            description: 'Input text or structured input',
          },
        ],
        requestExample: `curl -X POST {baseUrl}/v1/responses \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer sk-xxx" \\
  -d '{
    "model": "gpt-4o",
    "input": "Tell me a joke"
  }'`,
      },
      {
        method: 'POST',
        path: '/v1/responses/compact',
        descKey: '创建 OpenAI Responses（紧凑格式）',
        auth: 'Token',
      },
    ],
  },
  {
    key: 'claude',
    titleKey: 'Claude Messages',
    endpoints: [
      {
        method: 'POST',
        path: '/v1/messages',
        descKey: '创建 Claude Messages（Anthropic兼容）',
        auth: 'Token',
        params: [
          {
            name: 'model',
            type: 'string',
            required: true,
            description: 'Model ID, e.g. claude-sonnet-4-20250514',
          },
          {
            name: 'messages',
            type: 'array',
            required: true,
            description: 'Messages array',
          },
          {
            name: 'max_tokens',
            type: 'integer',
            required: true,
            description: 'Max output tokens',
          },
          {
            name: 'stream',
            type: 'boolean',
            required: false,
            description: 'Enable streaming',
          },
        ],
        requestExample: `curl -X POST {baseUrl}/v1/messages \\
  -H "Content-Type: application/json" \\
  -H "x-api-key: sk-xxx" \\
  -H "anthropic-version: 2023-06-01" \\
  -d '{
    "model": "claude-sonnet-4-20250514",
    "max_tokens": 1024,
    "messages": [
      {"role": "user", "content": "Hello, Claude!"}
    ]
  }'`,
        response: `{
  "id": "msg_xxx",
  "type": "message",
  "role": "assistant",
  "content": [{"type": "text", "text": "Hello!"}],
  "model": "claude-sonnet-4-20250514",
  "stop_reason": "end_turn",
  "usage": {"input_tokens": 10, "output_tokens": 5}
}`,
      },
    ],
  },
  {
    key: 'images',
    titleKey: '图片生成',
    endpoints: [
      {
        method: 'POST',
        path: '/v1/images/generations',
        descKey: '创建图片',
        auth: 'Token',
        params: [
          {
            name: 'model',
            type: 'string',
            required: false,
            description: 'Model ID, e.g. dall-e-3',
          },
          {
            name: 'prompt',
            type: 'string',
            required: true,
            description: 'Image description',
          },
          {
            name: 'n',
            type: 'integer',
            required: false,
            description: 'Number of images (default: 1)',
          },
          {
            name: 'size',
            type: 'string',
            required: false,
            description: 'Image size, e.g. 1024x1024',
          },
        ],
        requestExample: `curl -X POST {baseUrl}/v1/images/generations \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer sk-xxx" \\
  -d '{
    "model": "dall-e-3",
    "prompt": "A beautiful sunset over mountains",
    "n": 1,
    "size": "1024x1024"
  }'`,
        response: `{
  "created": 1589478378,
  "data": [{
    "url": "https://..."
  }]
}`,
      },
      {
        method: 'POST',
        path: '/v1/images/edits',
        descKey: '编辑图片',
        auth: 'Token',
      },
    ],
  },
  {
    key: 'embeddings',
    titleKey: '向量嵌入',
    endpoints: [
      {
        method: 'POST',
        path: '/v1/embeddings',
        descKey: '创建向量嵌入',
        auth: 'Token',
        params: [
          {
            name: 'model',
            type: 'string',
            required: true,
            description: 'Model ID, e.g. text-embedding-3-small',
          },
          {
            name: 'input',
            type: 'string|array',
            required: true,
            description: 'Input text or array of texts',
          },
        ],
        requestExample: `curl -X POST {baseUrl}/v1/embeddings \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer sk-xxx" \\
  -d '{
    "model": "text-embedding-3-small",
    "input": "Hello world"
  }'`,
        response: `{
  "object": "list",
  "data": [{
    "object": "embedding",
    "index": 0,
    "embedding": [0.0023064255, -0.009327292, ...]
  }],
  "model": "text-embedding-3-small",
  "usage": {"prompt_tokens": 2, "total_tokens": 2}
}`,
      },
    ],
  },
  {
    key: 'audio',
    titleKey: '音频',
    endpoints: [
      {
        method: 'POST',
        path: '/v1/audio/speech',
        descKey: '文本转语音（TTS）',
        auth: 'Token',
        params: [
          {
            name: 'model',
            type: 'string',
            required: true,
            description: 'Model ID, e.g. tts-1',
          },
          {
            name: 'input',
            type: 'string',
            required: true,
            description: 'Text to synthesize',
          },
          {
            name: 'voice',
            type: 'string',
            required: true,
            description: 'Voice ID, e.g. alloy, echo, fable, onyx, nova, shimmer',
          },
        ],
        requestExample: `curl -X POST {baseUrl}/v1/audio/speech \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer sk-xxx" \\
  -d '{
    "model": "tts-1",
    "input": "Hello, how are you?",
    "voice": "alloy"
  }' --output speech.mp3`,
      },
      {
        method: 'POST',
        path: '/v1/audio/transcriptions',
        descKey: '音频转文字（语音识别）',
        auth: 'Token',
        params: [
          {
            name: 'file',
            type: 'file',
            required: true,
            description: 'Audio file (multipart/form-data)',
          },
          {
            name: 'model',
            type: 'string',
            required: true,
            description: 'Model ID, e.g. whisper-1',
          },
        ],
        requestExample: `curl -X POST {baseUrl}/v1/audio/transcriptions \\
  -H "Authorization: Bearer sk-xxx" \\
  -F file="@audio.mp3" \\
  -F model="whisper-1"`,
      },
      {
        method: 'POST',
        path: '/v1/audio/translations',
        descKey: '音频翻译',
        auth: 'Token',
        params: [
          {
            name: 'file',
            type: 'file',
            required: true,
            description: 'Audio file (multipart/form-data)',
          },
          {
            name: 'model',
            type: 'string',
            required: true,
            description: 'Model ID, e.g. whisper-1',
          },
        ],
      },
    ],
  },
  {
    key: 'rerank',
    titleKey: '重排序',
    endpoints: [
      {
        method: 'POST',
        path: '/v1/rerank',
        descKey: '对文档进行重排序',
        auth: 'Token',
        params: [
          {
            name: 'model',
            type: 'string',
            required: true,
            description: 'Model ID',
          },
          {
            name: 'query',
            type: 'string',
            required: true,
            description: 'Query text',
          },
          {
            name: 'documents',
            type: 'array',
            required: true,
            description: 'Array of documents to rerank',
          },
          {
            name: 'top_n',
            type: 'integer',
            required: false,
            description: 'Number of results to return',
          },
        ],
        requestExample: `curl -X POST {baseUrl}/v1/rerank \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer sk-xxx" \\
  -d '{
    "model": "rerank-v3",
    "query": "What is AI?",
    "documents": ["AI is...", "Machine learning is..."],
    "top_n": 2
  }'`,
      },
    ],
  },
  {
    key: 'moderations',
    titleKey: '内容审核',
    endpoints: [
      {
        method: 'POST',
        path: '/v1/moderations',
        descKey: '内容审核检测',
        auth: 'Token',
        params: [
          {
            name: 'input',
            type: 'string|array',
            required: true,
            description: 'Text to check',
          },
          {
            name: 'model',
            type: 'string',
            required: false,
            description: 'Model ID',
          },
        ],
      },
    ],
  },
  {
    key: 'realtime',
    titleKey: '实时对话',
    endpoints: [
      {
        method: 'GET',
        path: '/v1/realtime',
        descKey: 'WebSocket 实时对话接口',
        auth: 'Token',
        params: [
          {
            name: 'model',
            type: 'string',
            required: true,
            description: 'Model ID (query parameter)',
          },
        ],
        requestExample: `wscat -c "wss://{host}/v1/realtime?model=gpt-4o-realtime" \\
  -H "Authorization: Bearer sk-xxx"`,
      },
    ],
  },
  {
    key: 'video',
    titleKey: '视频生成',
    endpoints: [
      {
        method: 'POST',
        path: '/v1/video/generations',
        descKey: '创建视频生成任务',
        auth: 'Token',
        params: [
          {
            name: 'model',
            type: 'string',
            required: true,
            description: 'Model ID',
          },
          {
            name: 'prompt',
            type: 'string',
            required: true,
            description: 'Video description',
          },
        ],
      },
      {
        method: 'GET',
        path: '/v1/video/generations/:task_id',
        descKey: '查询视频生成任务状态',
        auth: 'Token',
      },
      {
        method: 'POST',
        path: '/v1/videos',
        descKey: '创建视频（OpenAI兼容格式）',
        auth: 'Token',
      },
      {
        method: 'GET',
        path: '/v1/videos/:task_id',
        descKey: '查询视频任务状态（OpenAI兼容格式）',
        auth: 'Token',
      },
      {
        method: 'GET',
        path: '/v1/videos/:task_id/content',
        descKey: '获取视频内容/代理下载',
        auth: 'Token',
      },
    ],
  },
  {
    key: 'gemini',
    titleKey: 'Gemini',
    endpoints: [
      {
        method: 'GET',
        path: '/v1beta/models',
        descKey: '列出 Gemini 模型',
        auth: 'Token',
      },
      {
        method: 'POST',
        path: '/v1beta/models/{model}:{action}',
        descKey: 'Gemini API 调用（generateContent等）',
        auth: 'Token',
        params: [
          {
            name: 'model',
            type: 'string',
            required: true,
            description: 'e.g. gemini-2.5-flash',
          },
          {
            name: 'action',
            type: 'string',
            required: true,
            description:
              'e.g. generateContent, streamGenerateContent, countTokens',
          },
        ],
        requestExample: `curl -X POST "{baseUrl}/v1beta/models/gemini-2.5-flash:generateContent?key=sk-xxx" \\
  -H "Content-Type: application/json" \\
  -d '{
    "contents": [{
      "parts": [{"text": "Hello!"}]
    }]
  }'`,
      },
    ],
  },
  {
    key: 'midjourney',
    titleKey: 'Midjourney',
    endpoints: [
      {
        method: 'POST',
        path: '/mj/submit/imagine',
        descKey: '提交绘图任务',
        auth: 'Token',
      },
      {
        method: 'POST',
        path: '/mj/submit/change',
        descKey: '提交变换任务',
        auth: 'Token',
      },
      {
        method: 'POST',
        path: '/mj/submit/describe',
        descKey: '提交图片描述任务',
        auth: 'Token',
      },
      {
        method: 'POST',
        path: '/mj/submit/blend',
        descKey: '提交混合任务',
        auth: 'Token',
      },
      {
        method: 'POST',
        path: '/mj/submit/action',
        descKey: '提交动作任务',
        auth: 'Token',
      },
      {
        method: 'GET',
        path: '/mj/task/:id/fetch',
        descKey: '查询任务状态',
        auth: 'Token',
      },
      {
        method: 'POST',
        path: '/mj/task/list-by-condition',
        descKey: '按条件查询任务列表',
        auth: 'Token',
      },
    ],
  },
  {
    key: 'suno',
    titleKey: 'Suno Music',
    endpoints: [
      {
        method: 'POST',
        path: '/suno/submit/:action',
        descKey: '提交音乐生成任务',
        auth: 'Token',
        params: [
          {
            name: 'action',
            type: 'string',
            required: true,
            description: 'e.g. music, lyrics',
          },
        ],
      },
      {
        method: 'GET',
        path: '/suno/fetch/:id',
        descKey: '查询音乐任务结果',
        auth: 'Token',
      },
      {
        method: 'POST',
        path: '/suno/fetch',
        descKey: '批量查询任务',
        auth: 'Token',
      },
    ],
  },
  {
    key: 'billing',
    titleKey: '用量与计费',
    endpoints: [
      {
        method: 'GET',
        path: '/v1/dashboard/billing/subscription',
        descKey: '查询订阅信息',
        auth: 'Token',
      },
      {
        method: 'GET',
        path: '/v1/dashboard/billing/usage',
        descKey: '查询用量信息',
        auth: 'Token',
        params: [
          {
            name: 'start_date',
            type: 'string',
            required: true,
            description: 'Start date (YYYY-MM-DD)',
          },
          {
            name: 'end_date',
            type: 'string',
            required: true,
            description: 'End date (YYYY-MM-DD)',
          },
        ],
      },
    ],
  },
];

const Docs = () => {
  const { t } = useTranslation();
  const [statusState] = useContext(StatusContext);
  const serverAddress =
    statusState?.status?.server_address || `${window.location.origin}`;
  const [searchText, setSearchText] = useState('');
  const [activeSection, setActiveSection] = useState('auth');

  const filteredSections = useMemo(() => {
    if (!searchText) return apiSections;
    const lower = searchText.toLowerCase();
    return apiSections
      .map((section) => {
        if (section.isIntro) {
          if (
            t(section.titleKey).toLowerCase().includes(lower) ||
            section.key.toLowerCase().includes(lower)
          ) {
            return section;
          }
          return null;
        }
        const filteredEndpoints = section.endpoints?.filter(
          (ep) =>
            ep.path.toLowerCase().includes(lower) ||
            ep.method.toLowerCase().includes(lower) ||
            t(ep.descKey).toLowerCase().includes(lower),
        );
        if (
          filteredEndpoints?.length > 0 ||
          t(section.titleKey).toLowerCase().includes(lower)
        ) {
          return { ...section, endpoints: filteredEndpoints || section.endpoints };
        }
        return null;
      })
      .filter(Boolean);
  }, [searchText, t]);

  // Scroll to section on nav click
  const scrollToSection = (key) => {
    setActiveSection(key);
    const el = document.getElementById(`api-section-${key}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Track active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const container = document.getElementById('docs-content');
      if (!container) return;
      const scrollTop = container.scrollTop;
      for (const section of apiSections) {
        const el = document.getElementById(`api-section-${section.key}`);
        if (el && el.offsetTop - 100 <= scrollTop) {
          setActiveSection(section.key);
        }
      }
    };
    const container = document.getElementById('docs-content');
    container?.addEventListener('scroll', handleScroll);
    return () => container?.removeEventListener('scroll', handleScroll);
  }, []);

  const renderEndpoint = (ep) => {
    const example = ep.requestExample
      ? ep.requestExample.replace(/\{baseUrl\}/g, serverAddress).replace(/\{host\}/g, serverAddress.replace(/^https?:\/\//, ''))
      : null;
    return (
      <div
        key={`${ep.method}-${ep.path}`}
        style={{
          marginBottom: 24,
          padding: 20,
          background: 'var(--semi-color-bg-1)',
          borderRadius: 12,
          border: '1px solid var(--semi-color-border)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            marginBottom: 8,
          }}
        >
          <MethodTag method={ep.method} />
          <code
            style={{
              fontSize: 14,
              fontFamily: "'Fira Code', monospace",
              fontWeight: 600,
              color: 'var(--semi-color-text-0)',
            }}
          >
            {ep.path}
          </code>
        </div>
        <Paragraph style={{ marginBottom: 12, color: 'var(--semi-color-text-1)' }}>
          {t(ep.descKey)}
        </Paragraph>
        {ep.auth && (
          <div style={{ marginBottom: 12 }}>
            <Tag size='small' color='violet'>
              {t('认证')}: {ep.auth === 'Token' ? 'API Key (Bearer Token)' : ep.auth}
            </Tag>
          </div>
        )}
        {ep.params && (
          <div style={{ marginBottom: 12 }}>
            <Text strong size='small' style={{ display: 'block', marginBottom: 6 }}>
              {t('参数')}
            </Text>
            <ParamTable params={ep.params} />
          </div>
        )}
        {example && (
          <div>
            <Text strong size='small' style={{ display: 'block', marginBottom: 6 }}>
              {t('请求示例')}
            </Text>
            <CodeBlock>{example}</CodeBlock>
          </div>
        )}
        {ep.response && (
          <div>
            <Text strong size='small' style={{ display: 'block', marginBottom: 6 }}>
              {t('响应示例')}
            </Text>
            <CodeBlock language='json'>{ep.response}</CodeBlock>
          </div>
        )}
      </div>
    );
  };

  const renderAuthSection = () => (
    <div
      id='api-section-auth'
      style={{
        marginBottom: 32,
        padding: 24,
        background: 'var(--semi-color-bg-1)',
        borderRadius: 12,
        border: '1px solid var(--semi-color-border)',
      }}
    >
      <Title heading={4} style={{ marginBottom: 16 }}>
        {t('认证')}
      </Title>
      <Paragraph style={{ marginBottom: 16 }}>
        {t('所有 API 请求都需要认证。在请求头中携带 API Key 进行认证。')}
      </Paragraph>

      <Tabs type='line' size='small'>
        <TabPane tab='OpenAI Format' itemKey='openai'>
          <div style={{ padding: '12px 0' }}>
            <Paragraph style={{ marginBottom: 8 }}>
              {t('在请求头中使用 Authorization Bearer Token：')}
            </Paragraph>
            <CodeBlock>{`Authorization: Bearer sk-xxx`}</CodeBlock>
            <Paragraph style={{ marginBottom: 8 }}>
              {t('Base URL 设置为：')}
            </Paragraph>
            <CodeBlock>{serverAddress}</CodeBlock>
          </div>
        </TabPane>
        <TabPane tab='Claude Format' itemKey='claude'>
          <div style={{ padding: '12px 0' }}>
            <Paragraph style={{ marginBottom: 8 }}>
              {t('在请求头中使用 x-api-key：')}
            </Paragraph>
            <CodeBlock>{`x-api-key: sk-xxx\nanthropic-version: 2023-06-01`}</CodeBlock>
          </div>
        </TabPane>
        <TabPane tab='Gemini Format' itemKey='gemini'>
          <div style={{ padding: '12px 0' }}>
            <Paragraph style={{ marginBottom: 8 }}>
              {t('使用 URL 查询参数传递 API Key：')}
            </Paragraph>
            <CodeBlock>{`${serverAddress}/v1beta/models/gemini-2.5-flash:generateContent?key=sk-xxx`}</CodeBlock>
          </div>
        </TabPane>
      </Tabs>

      <div style={{ padding: '12px 0' }}>
        <Title heading={5} style={{ marginBottom: 8 }}>
          {t('SDK 配置示例')}
        </Title>
        <Tabs type='line' size='small'>
          <TabPane tab='Python (OpenAI)' itemKey='python'>
            <CodeBlock>{`from openai import OpenAI

client = OpenAI(
    api_key="sk-xxx",
    base_url="${serverAddress}/v1"
)

response = client.chat.completions.create(
    model="gpt-4o",
    messages=[{"role": "user", "content": "Hello!"}]
)`}</CodeBlock>
          </TabPane>
          <TabPane tab='Node.js' itemKey='node'>
            <CodeBlock>{`import OpenAI from 'openai';

const client = new OpenAI({
  apiKey: 'sk-xxx',
  baseURL: '${serverAddress}/v1',
});

const response = await client.chat.completions.create({
  model: 'gpt-4o',
  messages: [{ role: 'user', content: 'Hello!' }],
});`}</CodeBlock>
          </TabPane>
          <TabPane tab='cURL' itemKey='curl'>
            <CodeBlock>{`curl -X POST ${serverAddress}/v1/chat/completions \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer sk-xxx" \\
  -d '{
    "model": "gpt-4o",
    "messages": [{"role": "user", "content": "Hello!"}]
  }'`}</CodeBlock>
          </TabPane>
        </Tabs>
      </div>
    </div>
  );

  return (
    <div
      style={{
        display: 'flex',
        height: 'calc(100vh - 60px)',
        overflow: 'hidden',
      }}
    >
      {/* Left sidebar navigation */}
      <nav
        style={{
          width: 240,
          minWidth: 240,
          borderRight: '1px solid var(--semi-color-border)',
          padding: '20px 0',
          overflowY: 'auto',
          background: 'var(--semi-color-bg-0)',
        }}
        className='hidden md:block'
      >
        <div style={{ padding: '0 16px', marginBottom: 16 }}>
          <Input
            prefix={<IconSearch />}
            placeholder={t('搜索 API...')}
            value={searchText}
            onChange={(val) => setSearchText(val)}
            showClear
            size='small'
          />
        </div>
        {filteredSections.map((section) => (
          <div
            key={section.key}
            onClick={() => scrollToSection(section.key)}
            style={{
              padding: '8px 20px',
              cursor: 'pointer',
              fontSize: 14,
              color:
                activeSection === section.key
                  ? 'var(--semi-color-primary)'
                  : 'var(--semi-color-text-1)',
              fontWeight: activeSection === section.key ? 600 : 400,
              background:
                activeSection === section.key
                  ? 'var(--semi-color-primary-light-default)'
                  : 'transparent',
              borderRight:
                activeSection === section.key
                  ? '3px solid var(--semi-color-primary)'
                  : '3px solid transparent',
              transition: 'all 0.15s',
            }}
          >
            {t(section.titleKey)}
          </div>
        ))}
      </nav>

      {/* Main content area */}
      <div
        id='docs-content'
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: '24px 32px 80px',
        }}
      >
        <div style={{ maxWidth: 920, margin: '0 auto' }}>
          <Title heading={2} style={{ marginBottom: 8 }}>
            {t('API 文档')}
          </Title>
          <Paragraph style={{ marginBottom: 24, color: 'var(--semi-color-text-2)' }}>
            {t('完整的 API 接口文档，兼容 OpenAI、Claude、Gemini 等多种格式。')}
          </Paragraph>

          {/* Mobile search */}
          <div className='block md:hidden' style={{ marginBottom: 16 }}>
            <Input
              prefix={<IconSearch />}
              placeholder={t('搜索 API...')}
              value={searchText}
              onChange={(val) => setSearchText(val)}
              showClear
            />
          </div>

          {filteredSections.map((section) => {
            if (section.isIntro) {
              return renderAuthSection();
            }
            return (
              <div
                key={section.key}
                id={`api-section-${section.key}`}
                style={{ marginBottom: 40 }}
              >
                <Title heading={3} style={{ marginBottom: 16 }}>
                  {t(section.titleKey)}
                </Title>
                {section.endpoints?.map(renderEndpoint)}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Docs;

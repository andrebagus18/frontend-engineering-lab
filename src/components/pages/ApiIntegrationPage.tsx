import NavHeader from "../molecules/NavHeader";
import Cards from "../features/api-integration/components/Cards";
import ApiIntegration from "../features/api-integration/components/ApiPlayground";
import Response from "../features/api-integration/components/Response";
import { useApi } from "../features/api-integration/hooks/useApi";

function ApiIntegrationPage() {
  const {
    method,
    setMethod,
    endpoint,
    setEndpoint,
    loading,
    setErrors,
    handleSendRequest,
  } = useApi();

  return (
    <div className="space-y-4 p-5 md:p-6">
      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <NavHeader />
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-green-500/20 bg-green-500/10 px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-green-500" />
          <span className="text-xs font-medium text-green-500">
            API Playground
          </span>
        </div>
      </div>
      {/* Cards */}
      <Cards />

      {/* API Playground */}
      <ApiIntegration
        method={method}
        setMethod={setMethod}
        endpoint={endpoint}
        setEndpoint={setEndpoint}
        loading={loading}
        handleSendRequest={handleSendRequest}
      />

      {/* Response Viewer */}
      <Response />
    </div>
  );
}

export default ApiIntegrationPage;

const quizzes = {
    devops: [
        { question: "What is the role of an executor in Jenkins?", options: ["To manage user authentication and authorization", "To execute builds on a node (agent)", "To store build artifacts and logs", "To schedule builds and manage the build queue"], answer: 1 },
        { question: "What is the primary use of the Jenkins Master-Slave setup?", options: ["Distributing builds", "Enhancing user security", "Simplifying declarative pipelines", "Storing artifacts"], answer: 0 },
        { question: "Which package manager is commonly used to install Jenkins on Debian/Ubuntu-based Linux distributions?", options: ["yum", "apt", "pacman", "dnf"], answer: 1 },
        { question: "Which of the following is NOT a standard Jenkins job type?", options: ["Freestyle project", "Pipeline", "Maven project", "Docker container"], answer: 3 },
        { question: "What is the purpose of Kubernetes Horizontal Pod Autoscaler (HPA)?", options: ["Scale Pods up and down dynamically", "Create new ReplicaSets", "Manage deployments", "Update container images"], answer: 0 },
        { question: "What does the kubectl apply -f command do in Kubernetes?", options: ["Updates an object", "Creates or modifies an object", "Deletes an object", "Scales an object"], answer: 1 },
        { question: "How are Docker images integrated into a Jenkins pipeline?", options: ["By using the Docker CLI in scripts", "By using the Docker Compose plugin", "By using Kubernetes pods", "By using the Docker security plugin"], answer: 0 },
        { question: "What is the purpose of a Jenkinsfile?", options: ["To store Jenkins configuration details", "To manage Jenkins plugins", "To define the build pipeline", "To deploy Docker images"], answer: 2 },
        { question: "What is the primary purpose of Continuous Integration in DevOps practices?", options: ["Automating testing processes", "Automating deployment processes", "Merging code changes frequently", "Monitoring application performance"], answer: 2 },
        { question: "Which Jenkins feature helps to manage credentials for secure access?", options: ["Credential Store", "Security Plugin", "Credentials Plugin", "Vault Integration"], answer: 2 },
        { question: "How does Kubernetes ensure high availability for applications?", options: ["By using Pods", "By using Load Balancers", "By using Service Discovery", "By using ReplicaSets"], answer: 3 },
        { question: "What is the primary function of Kubernetes DaemonSet?", options: ["Ensures a copy of a Pod runs on all nodes", "Scales Pods dynamically", "Manages node configurations", "Provides load balancing"], answer: 0 },
        { question: "What does the kubectl rollout restart command do?", options: ["Deletes all Pods and recreates", "Updates Pod configuration", "Restarts Pods in a Deployment", "Reschedules Pods to other nodes"], answer: 2 },
        { question: "What is the role of kubectl expose in Kubernetes?", options: ["To create a Service for a Pod", "To list all Services", "To create a Pod", "To delete a Service"], answer: 0 },
        { question: "Which Jenkins plugin allows integration with Docker?", options: ["Docker Pipeline Plugin", "Docker Integration Plugin", "Docker CLI Plugin", "Docker Deployment Plugin"], answer: 0 },
        { question: "What is a key advantage of the Jenkins Master-Slave architecture?", options: ["Faster builds", "Distributed workload", "Better UI", "Advanced security"], answer: 1 },
        { question: "In Kubernetes, which object automatically restarts a failed Pod?", options: ["Deployment", "ReplicaSet", "DaemonSet", "StatefulSet"], answer: 1 },
        { question: "What is a 'Blue/Green' deployment strategy?", options: ["Deploying a new version alongside the old version, then switching traffic to the new version once it's ready", "Deploying a new version to a small subset of users before rolling it out to everyone", "Gradually replacing pods of the old version with pods of the new version", "Rolling back to the previous version in case of failure"], answer: 0 },
        { question: "Which of the following Kubernetes objects is stateful by design?", options: ["Pod", "StatefulSet", "Deployment", "ReplicaSet"], answer: 1 },
        { question: "In Kubernetes, what does a ServiceAccount provide?", options: ["Pod-to-Pod communication", "API access for Pods", "Node-level access control", "Network policy enforcement"], answer: 1 },
        { question: "Which Jenkins plugin is used to trigger builds from GitHub webhooks?", options: ["GitHub Plugin", "Webhook Plugin", "Pipeline Plugin", "SCM Plugin"], answer: 0 },
        { question: "What is the default file name for a Jenkins declarative pipeline script?", options: ["Jenkinsfile", "Pipelinefile", "Buildfile", "Jobfile"], answer: 0 },
        { question: "Which Kubernetes component is responsible for service discovery?", options: ["Kubelet", "kube-dns", "Scheduler", "API Server"], answer: 1 },
        { question: "Which Kubernetes resource is used to define CPU and memory constraints for containers?", options: ["Pod", "ConfigMap", "ResourceQuota", "LimitRange"], answer: 3 },
        { question: "What does kubectl get svc command list?", options: ["Pods", "Deployments", "Services", "StatefulSets"], answer: 2 },
        { question: "What is the purpose of Role-Based Access Control (RBAC) in Jenkins?", options: ["To encrypt sensitive data in Jenkins", "To manage user permissions and access to Jenkins resources", "To configure build triggers and notifications", "To manage Jenkins plugins and extensions"], answer: 1 },
        { question: "Which Kubernetes command scales a deployment to 3 replicas?", options: ["kubectl scale deployment --replicas=3", "kubectl scale pod --replicas=3", "kubectl scale service --replicas=3", "kubectl scale rs --replicas=3"], answer: 0 },
        { question: "What is the correct syntax for a Jenkins declarative pipeline that builds a Maven project?", options: ["Uses stages and steps keywords", "Uses build and run keywords", "Only uses steps", "Uses tasks and execute"], answer: 0 },
        { question: "What is the role of the kube-apiserver?", options: ["It runs on each node and manages containers", "It exposes the Kubernetes API and handles API requests", "It schedules pods onto nodes", "It manages controllers in the cluster"], answer: 1 },
        { question: "How can you scale a Kubernetes Deployment to 5 replicas using the CLI?", options: ["Use kubectl scale --replicas=5", "Use kubectl deploy --replicas=5", "Use kubectl apply -f with replicas", "Modify the YAML and redeploy"], answer: 0 },
        { question: "How do you configure Jenkins to send build notifications to Slack?", options: ["Install Slack plugin", "Install the Notifications plugin", "Configure Jenkins CLI", "Use Declarative notifications"], answer: 0 },
        { question: "Which tool is commonly used to set up a local Kubernetes cluster for development and testing?", options: ["kubeadm", "kubectl", "minikube", "kubelet"], answer: 2 },
        { question: "Write a Jenkins pipeline script that clones a GitHub repository and builds the project using Maven.", options: ["Declarative pipeline", "Scripted pipeline", "CLI-based pipeline", "XML-based pipeline"], answer: 0 },
        { question: "How does Kubernetes handle node failures?", options: ["The control plane automatically restarts the failed node", "The pods running on the failed node are rescheduled onto other healthy nodes", "Manual intervention is required", "The entire cluster is shut down"], answer: 1 },
        { question: "How do you perform a rolling update in Kubernetes?", options: ["Using kubectl set image", "Using kubectl edit pod", "Using kubectl rolling-update", "Using kubectl scale"], answer: 0 },
        { question: "How do you perform a rollback to a previous deployment version?", options: ["kubectl delete deployment", "kubectl rollout undo deployment", "kubectl scale deployment --replicas=0", "kubectl apply -f"], answer: 1 },
        { question: "What happens if the Jenkins master fails in a master-slave setup?", options: ["Jobs on slaves will continue running", "All builds stop", "Slaves take over as master", "Jobs are queued until master is restored"], answer: 1 },
        { question: "How does Kubernetes handle a Pod that exceeds its resource limits?", options: ["It kills the Pod", "It throttles the Pod's CPU usage", "It scales up the Pod automatically", "It sends an alert"], answer: 1 },
        { question: "Which Jenkins feature allows you to parameterize builds for dynamic inputs?", options: ["Groovy scripts", "Parameterized Builds Plugin", "Pipeline Parameters", "Environment Variables"], answer: 2 },
        { question: "Which Kubernetes object is used to expose a service outside the cluster?", options: ["Ingress", "NodePort", "LoadBalancer", "All of the above"], answer: 3 },
        { question: "What is the purpose of a Kubernetes Ingress?", options: ["To provide internal load balancing", "To expose services using HTTP/HTTPS routing", "To manage DNS records", "To define network policies"], answer: 1 },
        { question: "In Jenkins, which pipeline construct allows retrying a failed step?", options: ["try-catch", "retry", "rescue", "onFailure"], answer: 1 },
        { question: "What is the purpose of a Kubernetes ServiceAccount?", options: ["Provides access credentials for Pods", "Tracks Pod usage", "Monitors resource allocation", "Schedules Pods"], answer: 0 },
        { question: "Which Kubernetes object ensures that a minimum number of Pods are always available?", options: ["ReplicaSet", "PodDisruptionBudget", "DaemonSet", "StatefulSet"], answer: 1 },
        { question: "Which Kubernetes component enforces policies and verifies security requirements for Pods?", options: ["Kube-Controller", "Kubelet", "API Server", "Admission Controller"], answer: 3 },
        { question: "What is the purpose of the checkout step in a Jenkins pipeline?", options: ["Pulls code from SCM", "Builds the code", "Pushes artifacts to a registry", "Notifies Slack"], answer: 0 },
        { question: "In Jenkins, how can you schedule a job to run every weekday at 10 AM?", options: ["@10am weekdays", "0 10 * * 1-5", "10:00 weekdays", "@daily 10am"], answer: 1 },
        { question: "Which Jenkins plugin integrates with SonarQube for code quality analysis?", options: ["Sonar Plugin", "Quality Plugin", "CodeScanner Plugin", "Jenkins Sonar Integration"], answer: 0 },
        { question: "What is the default network type used in Kubernetes for Pod communication?", options: ["Host Network", "Bridge Network", "Overlay Network", "Flat Network"], answer: 2 },
        { question: "Which Jenkins log file contains detailed execution logs for jobs?", options: ["jenkins.log", "job.log", "build.log", "jenkins_build.log"], answer: 2 },
        { question: "Which Jenkinsfile directive is used to define parallel stages?", options: ["parallelStages", "parallel", "stagesParallel", "multiStage"], answer: 1 },
        { question: "What is a StatefulSet in Kubernetes primarily used for?", options: ["Stateless applications", "Databases requiring persistence", "Load balancing", "Scaling deployments"], answer: 1 },
        { question: "In Jenkins, which option best secures sensitive variables in pipelines?", options: ["Encrypt in Jenkinsfile", "Use Jenkins Credentials plugin", "Store in environment variables", "Hide in Groovy script"], answer: 1 },
        { question: "What happens if you delete a Pod managed by a ReplicaSet in Kubernetes?", options: ["The Pod is gone permanently", "The ReplicaSet creates a new Pod", "The ReplicaSet is deleted", "The Deployment is affected"], answer: 1 },
        { question: "Which Kubernetes object is used to ensure a specific number of Pods are running at all times?", options: ["Deployment", "DaemonSet", "ReplicaSet", "StatefulSet"], answer: 2 },
        { question: "In Kubernetes, which resource controls external HTTP and HTTPS access to services?", options: ["Pod", "Service", "Ingress", "ConfigMap"], answer: 2 },
        { question: "What is the purpose of a Jenkinsfile?", options: ["To define pipeline configurations", "To run Jenkins server", "To debug Jenkins builds", "To manage users"], answer: 0 },
        { question: "What is the purpose of kubectl config use-context?", options: ["Switches Kubernetes clusters", "Deletes cluster configuration", "Connects to a Pod", "Updates cluster credentials"], answer: 0 },
        { question: "Which Jenkins plugin is commonly used for integrating Docker?", options: ["Docker Pipeline Plugin", "Docker Integration Plugin", "Docker Runner Plugin", "Jenkins Docker Plugin"], answer: 0 },
        { question: "How does Kubernetes handle container failures within a Pod?", options: ["Automatically retries", "Deletes the Pod", "Does nothing", "Restarts the container"], answer: 3 },
        { question: "In Jenkins, which type of job configuration is used for managing pipelines as code?", options: ["Freestyle Job", "Pipeline Job", "Multi-Branch Pipeline", "Scripted Pipeline"], answer: 1 },
        { question: "What happens if a Kubernetes Pod fails?", options: ["The ReplicaSet recreates it", "The Deployment stops", "Manual intervention is required", "The cluster shuts down"], answer: 0 },
        { question: "Which command is used to view the YAML definition of a Kubernetes object?", options: ["kubectl get -o yaml", "kubectl describe", "kubectl logs", "kubectl edit"], answer: 0 },
        { question: "Which Jenkins plugin is required for managing distributed builds?", options: ["Pipeline Plugin", "Build Executor Plugin", "SSH Build Agents Plugin", "Agent Management Plugin"], answer: 2 },
        { question: "What is the purpose of kube-dns or CoreDNS in Kubernetes?", options: ["To manage network policies", "To provide DNS resolution for services", "To manage external load balancers", "To manage pod networking"], answer: 1 },
        { question: "In Jenkins, what is the purpose of the post directive in a pipeline?", options: ["Define cleanup actions", "Trigger downstream jobs", "Manage post-build artifacts", "Notify users"], answer: 0 },
        { question: "Which Service type exposes a service on a static port on each node's IP?", options: ["ClusterIP", "NodePort", "LoadBalancer", "ExternalName"], answer: 1 },
        { question: "How can you restrict user access in Jenkins?", options: ["Using Security Realm", "Disabling anonymous access", "Configuring Role-Based Access Control", "Using all the above"], answer: 3 },
        { question: "What does the archiveArtifacts step in a Jenkins pipeline do?", options: ["Stores build results", "Archives build artifacts", "Sends logs to a remote server", "Notifies users"], answer: 1 },
        { question: "What is the significance of the 'Blue Ocean' plugin in Jenkins?", options: ["Simplifies job visualization", "Enables cloud builds", "Enhances security", "Provides debugging tools"], answer: 0 },
        { question: "What is the purpose of the kubectl port-forward command?", options: ["Forward traffic to a specific node", "Forward traffic to a Pod", "Enable internal load balancing", "Create network policies"], answer: 1 },
        { question: "In Jenkins, which script-based pipeline style is commonly used for complex workflows?", options: ["Freestyle Job", "Declarative Pipeline", "Scripted Pipeline", "Multi-Branch Pipeline"], answer: 2 },
        { question: "In a Jenkins master-slave setup, what mechanism ensures secure communication between nodes?", options: ["SSH", "HTTP", "RPC", "WebSocket"], answer: 0 },
        { question: "In Jenkins, which step is necessary to integrate with Docker?", options: ["Install Docker CLI on Jenkins", "Configure a Docker agent", "Install Docker Pipeline plugin", "All of the above"], answer: 3 },
        { question: "What does the kubectl logs command do?", options: ["Displays node logs", "Displays Pod logs", "Displays container logs", "Displays Service logs"], answer: 1 }
    ],
    k8s: [
        { question: "What is the main function of Kubernetes?", options: ["Orchestrating containers", "Writing apps", "Storing data", "Serving static websites"], answer: 0 },
        { question: "Which company originally developed Kubernetes?", options: ["Microsoft", "Google", "Amazon", "IBM"], answer: 1 },
        { question: "What is a Kubernetes cluster?", options: ["A group of containers", "A set of nodes working together", "A single database", "A network tool"], answer: 1 },
        { question: "What is the smallest deployable unit in Kubernetes?", options: ["Node", "Pod", "Cluster", "Service"], answer: 1 },
        { question: "What is the purpose of the kube-scheduler component?", options: ["Managing pods", "Assigning pods to nodes", "Monitoring nodes", "Storing cluster data"], answer: 1 },
        { question: "How does Kubernetes ensure high availability?", options: ["By replicating nodes", "By using Load Balancers", "By scaling pods", "All of the above"], answer: 3 },
        { question: "What is the role of the etcd component in Kubernetes?", options: ["Managing logs", "Storing cluster state", "Monitoring nodes", "Assigning IPs"], answer: 1 },
        { question: "Which command is used to get all namespaces in a cluster?", options: ["kubectl get pods", "kubectl get namespaces", "kubectl describe pods", "kubectl list namespaces"], answer: 1 },
        { question: "A Kubernetes pod is 'CrashLoopBackOff'. What could be the reason?", options: ["Misconfigured image", "Lack of CPU", "Incorrect port", "Unreachable node"], answer: 0 },
        { question: "Which component in Kubernetes serves as the cluster's brain?", options: ["Kubelet", "Kube-proxy", "Kube-apiserver", "Scheduler"], answer: 2 },
        { question: "What is the primary role of the kubelet in a Kubernetes cluster?", options: ["Managing networking", "Monitoring applications", "Running containers", "Assigning IPs"], answer: 2 },
        { question: "Which Kubernetes component manages network rules to allow pods to communicate?", options: ["Kubelet", "Kube-proxy", "Kube-scheduler", "Controller manager"], answer: 1 },
        { question: "Where is the cluster state stored in Kubernetes?", options: ["ConfigMap", "etcd", "Kube-proxy", "Controller manager"], answer: 1 },
        { question: "What is the primary function of the controller manager in Kubernetes?", options: ["Enforcing policies", "Managing controllers", "Scaling replicas", "Storing logs"], answer: 1 },
        { question: "What is the role of the scheduler in Kubernetes?", options: ["Managing API calls", "Assigning pods to nodes", "Balancing cluster state", "Monitoring pods"], answer: 1 },
        { question: "What type of network model does Kubernetes use for pod communication?", options: ["Layer 4", "Layer 7", "Flat network", "Hierarchical network"], answer: 2 },
        { question: "Which command displays the configuration of the kubelet on a node?", options: ["kubectl describe kubelet", "kubectl get config", "kubectl describe node", "kubectl get kubelet"], answer: 2 },
        { question: "A node in a Kubernetes cluster is marked as 'NotReady'. What could be the reason?", options: ["Missing pod labels", "Kubelet not running", "Invalid container image", "API server is down"], answer: 1 },
        { question: "What is a pod in Kubernetes?", options: ["A container group", "A single container", "A node", "A service"], answer: 0 },
        { question: "What is the purpose of a ReplicaSet in Kubernetes?", options: ["Scaling applications", "Storing logs", "Managing nodes", "Defining networks"], answer: 0 },
        { question: "Which command is used to delete a pod in Kubernetes?", options: ["kubectl remove pod", "kubectl delete pod", "kubectl drop pod", "kubectl terminate pod"], answer: 1 },
        { question: "What is the primary use of a Deployment in Kubernetes?", options: ["Deploying images", "Scaling and managing pods", "Scheduling nodes", "Managing services"], answer: 1 },
        { question: "What happens if a pod fails in a ReplicaSet?", options: ["It's recreated", "It's deleted", "Nothing happens", "It's reconfigured"], answer: 0 },
        { question: "Which field in a Deployment ensures the pod uses a specific version of an image?", options: ["spec.strategy", "spec.template.spec.containers.image", "metadata.name", "spec.selector"], answer: 1 },
        { question: "How do you scale a deployment to 5 replicas?", options: ["kubectl scale --replicas=5", "kubectl scale deployment", "kubectl add replicas 5", "kubectl update replicas"], answer: 0 },
        { question: "Which command displays logs of a specific pod?", options: ["kubectl get logs", "kubectl log pod", "kubectl logs", "kubectl describe logs"], answer: 2 },
        { question: "How do you update the image of a deployment using kubectl?", options: ["kubectl edit deployment", "kubectl set image", "kubectl update deployment", "kubectl patch deployment"], answer: 1 },
        { question: "A pod is stuck in the 'ContainerCreating' state. What is a likely cause?", options: ["Missing container", "Failed image pull", "Node unavailability", "Resource constraints"], answer: 1 },
        { question: "A pod keeps restarting. What could be a potential issue?", options: ["Out of memory", "Incorrect container port", "Invalid ReplicaSet", "Cluster down"], answer: 0 },
        { question: "A deployment rollout is paused. What command can you use to resume it?", options: ["kubectl restart rollout", "kubectl resume rollout", "kubectl rollout restart", "kubectl rollout resume"], answer: 3 },
        { question: "What is the primary purpose of a Service in Kubernetes?", options: ["To expose pods", "To schedule pods", "To manage storage", "To restart pods"], answer: 0 },
        { question: "Which type of Kubernetes service is used for internal cluster communication?", options: ["NodePort", "LoadBalancer", "ClusterIP", "ExternalName"], answer: 2 },
        { question: "What does a NodePort service do?", options: ["Exposes the app on a random port", "Exposes the app on a fixed port", "Exposes only internally", "Does not expose the app"], answer: 1 },
        { question: "What is the role of kube-proxy in networking?", options: ["Manages DNS", "Routes traffic to services", "Assigns IPs to pods", "Monitors pod health"], answer: 1 },
        { question: "Which protocol is supported by Kubernetes services by default?", options: ["HTTP", "TCP", "FTP", "SMTP"], answer: 1 },
        { question: "How can a LoadBalancer service expose an app on multiple external IPs?", options: ["By adding annotations", "By using multiple pods", "By using a ReplicaSet", "Not possible"], answer: 0 },
        { question: "Which command retrieves the IP of a ClusterIP service?", options: ["kubectl get pod", "kubectl get svc", "kubectl describe pod", "kubectl get clusterip"], answer: 1 },
        { question: "How do you expose a deployment as a NodePort service?", options: ["kubectl create service nodeport", "kubectl expose deployment", "kubectl get nodeport", "kubectl edit service"], answer: 1 },
        { question: "How do you specify a custom port for a NodePort service in YAML?", options: ["spec.ports[].port", "spec.type.port", "spec.ports[].nodePort", "spec.service.port"], answer: 2 },
        { question: "A pod is unreachable despite a valid ClusterIP service. What might be the issue?", options: ["Pod not ready", "Incorrect labels", "Service not created", "Network policy blocking traffic"], answer: 0 },
        { question: "A NodePort service is not accessible externally. What could be the reason?", options: ["Firewall blocking", "Pod crash", "Incorrect labels", "Missing deployment"], answer: 0 },
        { question: "A LoadBalancer service is not exposing an external IP. What could be the cause?", options: ["Misconfigured LoadBalancer", "Unreachable pods", "ClusterIP misconfigured", "Node crash"], answer: 0 },
        { question: "What is the purpose of ConfigMaps in Kubernetes?", options: ["Store binary data", "Store configuration data", "Store pod logs", "Store images"], answer: 1 },
        { question: "How is data stored in a Kubernetes Secret?", options: ["As plain text", "As JSON", "As Base64 encoded", "As YAML"], answer: 2 },
        { question: "Can ConfigMaps store sensitive data like passwords?", options: ["Yes", "No", "Only in JSON", "Only in YAML"], answer: 1 },
        { question: "How are ConfigMaps typically consumed by a pod?", options: ["Mounted as volumes", "Directly accessed", "Using kube-proxy", "With a deployment"], answer: 0 },
        { question: "What type of Kubernetes object is a Secret?", options: ["Pod", "Deployment", "Cluster-wide resource", "Namespaced resource"], answer: 3 },
        { question: "How can you restrict access to a Secret in Kubernetes?", options: ["By using RBAC", "By setting permissions in YAML", "By modifying kubelet", "By using labels"], answer: 0 },
        { question: "How do you create a ConfigMap from a file?", options: ["kubectl apply -f", "kubectl create configmap", "kubectl set config", "kubectl describe configmap"], answer: 1 },
        { question: "Which field in a pod spec is used to reference a Secret as an environment variable?", options: ["secret.env", "envFrom", "secretFrom", "volumeMounts"], answer: 1 },
        { question: "How do you create a Secret with username and password from the CLI?", options: ["kubectl create secret generic", "kubectl set secret", "kubectl apply secret", "kubectl create config"], answer: 0 },
        { question: "A pod fails to access a ConfigMap. What might be the issue?", options: ["Incorrect pod labels", "Missing ConfigMap", "Cluster is down", "Incorrect image name"], answer: 1 },
        { question: "A pod cannot access a Secret mounted as a volume. What could be wrong?", options: ["Secret not found", "Pod labels missing", "Secret is corrupted", "Incorrect kube-proxy config"], answer: 0 },
        { question: "A pod consumes a ConfigMap but the data is outdated. What could resolve this?", options: ["Restart the pod", "Delete ConfigMap", "Recreate pod", "Manually update data"], answer: 0 },
        { question: "What is the purpose of PersistentVolume (PV) in Kubernetes?", options: ["To store pod logs", "To provide persistent storage", "To expose pods", "To monitor clusters"], answer: 1 },
        { question: "What is the role of PersistentVolumeClaim (PVC)?", options: ["Request persistent storage", "Bind pods to nodes", "Manage storage classes", "Expose data"], answer: 0 },
        { question: "What is a StorageClass in Kubernetes?", options: ["A type of PV", "Defines storage policies", "A pod specification", "A cluster role"], answer: 1 },
        { question: "Which type of volume is suitable for temporary storage in Kubernetes?", options: ["PersistentVolume", "ConfigMap", "Secret", "EmptyDir"], answer: 3 },
        { question: "What happens when a pod using an EmptyDir volume restarts?", options: ["Volume persists", "Volume is deleted", "Volume is re-created", "Volume is inaccessible"], answer: 0 },
        { question: "Which field in a PVC spec is used to request storage size?", options: ["spec.storage", "resources.requests.storage", "spec.capacity", "storage.resources"], answer: 1 },
        { question: "How do you create a PersistentVolumeClaim using a YAML file?", options: ["kubectl apply -f", "kubectl create pvc", "kubectl set pvc", "kubectl describe pvc"], answer: 0 },
        { question: "Which field in a PV spec specifies the storage backend type?", options: ["spec.storageClass", "spec.backendType", "spec.volumeMode", "spec.persistentVolumeReclaimPolicy"], answer: 2 },
        { question: "How do you bind a PVC to a specific PV?", options: ["By matching labels", "By using a selector", "By referencing PV name", "It happens automatically"], answer: 1 },
        { question: "A PVC is not bound to any PV. What might be the issue?", options: ["Mismatched labels", "Cluster is down", "Insufficient storage", "PV is corrupted"], answer: 0 },
        { question: "A pod using a PersistentVolume is stuck in 'ContainerCreating' state. What could be wrong?", options: ["Missing PVC", "Node not ready", "Pod labels missing", "Incorrect pod spec"], answer: 0 },
        { question: "A pod cannot write to a PersistentVolume. What could resolve the issue?", options: ["Check access mode", "Restart pod", "Recreate PVC", "Increase PV size"], answer: 0 },
        { question: "What is the main purpose of Kubernetes Volumes?", options: ["To manage pod lifecycle", "To provide storage to containers", "To scale pods", "To monitor logs"], answer: 1 },
        { question: "How is a PersistentVolume different from a Volume?", options: ["PVs are temporary", "PVs are for persistent storage", "PVs are pod-specific", "PVs are immutable"], answer: 1 },
        { question: "Which access mode allows multiple nodes to read and write to a volume?", options: ["ReadWriteOnce", "ReadOnlyMany", "ReadWriteMany", "ReadOnlyOnce"], answer: 2 },
        { question: "What happens to a PersistentVolume after its associated PVC is deleted?", options: ["It is released", "It is retained", "It is deleted", "It is reallocated"], answer: 0 },
        { question: "What is the default reclaim policy for dynamically provisioned PersistentVolumes?", options: ["Retain", "Recycle", "Delete", "None"], answer: 2 },
        { question: "Which command lists all PersistentVolumes in the cluster?", options: ["kubectl get pv", "kubectl get pvc", "kubectl get volumes", "kubectl list pv"], answer: 0 },
        { question: "How do you create a PersistentVolume using a YAML file?", options: ["kubectl apply -f", "kubectl create volume", "kubectl set pv", "kubectl describe volume"], answer: 0 },
        { question: "How do you dynamically provision a PersistentVolumeClaim?", options: ["Specify a StorageClass", "Specify a volume type", "Set reclaim policy", "Use volume labels"], answer: 0 },
        { question: "How do you bind a PersistentVolumeClaim to a specific volume using YAML?", options: ["Use volume labels", "Set volumeName in PVC", "Use accessModes", "Set reclaim policy"], answer: 1 },
        { question: "A pod cannot access a volume mounted as ReadWriteOnce. What could be the issue?", options: ["Incorrect labels", "Volume already in use", "Pod is down", "PVC is missing"], answer: 1 },
        { question: "A PersistentVolumeClaim is bound, but the pod cannot mount the volume. What could be wrong?", options: ["Incorrect access mode", "Volume deleted", "Pod spec incorrect", "PVC is corrupted"], answer: 0 },
        { question: "A PersistentVolume remains in Released state. What can resolve this issue?", options: ["Delete and recreate PV", "Recycle PV", "Manually reclaim", "Change access mode"], answer: 2 },
        { question: "What is the primary role of the Kubernetes scheduler?", options: ["To create pods", "To delete nodes", "To assign pods to nodes", "To manage secrets"], answer: 2 },
        { question: "Which factors does the Kubernetes scheduler consider when assigning pods to nodes?", options: ["Node health", "Resource requests", "Affinity rules", "All of the above"], answer: 3 },
        { question: "What is the purpose of taints and tolerations in Kubernetes scheduling?", options: ["To prevent pod eviction", "To manage storage", "To influence pod placement", "To delete nodes"], answer: 2 },
        { question: "What happens if no suitable node is found for a pod during scheduling?", options: ["Pod is deleted", "Pod remains unscheduled", "Pod is rescheduled", "Pod is terminated"], answer: 1 },
        { question: "How do node affinity rules affect pod scheduling?", options: ["Enforce specific node placement", "Ignore resource constraints", "Override taints", "Evict pods"], answer: 0 },
        { question: "Which field in a pod spec is used to define nodeSelector for scheduling?", options: ["spec.selector", "spec.nodeName", "spec.nodeSelector", "spec.schedulingPolicy"], answer: 2 },
        { question: "How do you define a taint on a node?", options: ["kubectl set taint", "kubectl apply taint", "kubectl taint node", "kubectl label taint"], answer: 2 },
        { question: "How do you specify pod tolerations in a YAML file?", options: ["spec.tolerations", "spec.affinity", "spec.taints", "spec.schedulingPolicy"], answer: 0 },
        { question: "A pod remains in Pending state due to scheduling issues. What might be the cause?", options: ["No suitable nodes", "Pod crash", "Node labels missing", "Kubelet not ready"], answer: 0 },
        { question: "A node has a taint, but pods are being scheduled on it. What could be wrong?", options: ["Taint misconfigured", "Pods lack tolerations", "Taint expired", "Node selector overridden"], answer: 1 },
        { question: "A pod is incorrectly scheduled on a node. What could resolve the issue?", options: ["Add a taint", "Update node affinity", "Recreate pod", "Add resource limits"], answer: 1 },
        { question: "What is the purpose of Kubernetes monitoring?", options: ["To scale pods", "To ensure cluster health", "To deploy applications", "To manage PVCs"], answer: 1 },
        { question: "Which component is commonly used for Kubernetes monitoring?", options: ["Prometheus", "etcd", "Kube-scheduler", "Kube-proxy"], answer: 0 },
        { question: "What is the role of Fluentd in Kubernetes logging?", options: ["Collecting logs", "Managing secrets", "Scaling nodes", "Assigning pods"], answer: 0 },
        { question: "What format are Kubernetes logs typically stored in?", options: ["JSON", "XML", "Plain text", "YAML"], answer: 2 },
        { question: "How does Kubernetes ensure log rotation?", options: ["By default", "By using log drivers", "By using Fluentd", "Manually configured"], answer: 1 },
        { question: "Which command retrieves logs from a specific pod?", options: ["kubectl get logs", "kubectl logs", "kubectl describe logs", "kubectl retrieve logs"], answer: 1 },
        { question: "How do you stream live logs from a pod?", options: ["kubectl logs --tail", "kubectl logs -f", "kubectl get logs", "kubectl follow logs"], answer: 1 },
        { question: "How do you specify the number of lines to retrieve from pod logs?", options: ["--limit", "--tail", "--lines", "--fetch"], answer: 1 },
        { question: "A pod's logs are not visible using the 'kubectl logs' command. What might be the issue?", options: ["Log rotation", "Pod not running", "Container crashed", "Missing permissions"], answer: 1 },
        { question: "Logs are missing from the monitoring dashboard. What could resolve this?", options: ["Check Fluentd config", "Recreate pod", "Restart cluster", "Delete PVC"], answer: 0 },
        { question: "Metrics from a node are not visible. What could be the cause?", options: ["Node not labeled", "Missing metrics-server", "Taints on the node", "Log rotation enabled"], answer: 1 },
        { question: "What is the purpose of Role-Based Access Control (RBAC) in Kubernetes?", options: ["To manage network policies", "To assign permissions", "To encrypt secrets", "To schedule pods"], answer: 1 },
        { question: "How can you limit pod privileges in Kubernetes?", options: ["By using RBAC", "By creating network policies", "By using a PodSecurityPolicy", "By setting node taints"], answer: 2 },
        { question: "What is the purpose of network policies in Kubernetes?", options: ["To monitor nodes", "To control pod-to-pod communication", "To enforce access control", "To log traffic"], answer: 1 },
        { question: "How does Kubernetes ensure that Secrets are not exposed in plain text?", options: ["By using encryption", "By using etcd", "By using Base64 encoding", "By using labels"], answer: 0 },
        { question: "Which Kubernetes component is responsible for certificate management?", options: ["Kube-apiserver", "Kube-controller-manager", "Kube-scheduler", "Kube-proxy"], answer: 1 },
        { question: "How do you create a Kubernetes Secret using the CLI?", options: ["kubectl set secret", "kubectl create secret", "kubectl apply secret", "kubectl generate secret"], answer: 1 },
        { question: "How do you enable RBAC in a Kubernetes cluster?", options: ["Add a role", "Modify kube-apiserver", "Add a RoleBinding", "Set a cluster role"], answer: 1 },
        { question: "How do you restrict a pod from running as root?", options: ["Use PodSecurityPolicy", "Set node taints", "Apply network policy", "Use role bindings"], answer: 0 },
        { question: "A pod fails to access a Kubernetes Secret. What could be the issue?", options: ["Missing Secret", "Cluster down", "Pod labels missing", "Incorrect RBAC role"], answer: 0 },
        { question: "A pod's network traffic is not following the network policy rules. What might be wrong?", options: ["Missing labels", "Incorrect taints", "Network plugin issue", "Log rotation enabled"], answer: 0 },
        { question: "What is Kubernetes Helm?", options: ["A container runtime", "A deployment tool", "A package manager", "A logging tool"], answer: 2 },
        { question: "What is a Helm chart in Kubernetes?", options: ["A deployment object", "A configuration template", "A network policy", "A PersistentVolume"], answer: 1 },
        { question: "How does Helm handle versioning of applications?", options: ["By using tags", "By using values.yaml", "By using chart.yaml", "By using labels"], answer: 2 },
        { question: "What is the purpose of the values.yaml file in a Helm chart?", options: ["To store templates", "To define chart metadata", "To store configuration values", "To deploy services"], answer: 2 },
        { question: "What command upgrades an already installed Helm release?", options: ["helm install", "helm upgrade", "helm apply", "helm deploy"], answer: 1 },
        { question: "How do you install a Helm chart from a repository?", options: ["helm init", "helm repo add", "helm install", "helm fetch"], answer: 2 },
        { question: "How do you rollback a Helm release to a previous version?", options: ["helm rollback", "helm downgrade", "helm reset", "helm revert"], answer: 0 },
        { question: "How do you list all Helm releases in a Kubernetes cluster?", options: ["helm list", "helm show", "helm get releases", "helm describe releases"], answer: 0 },
        { question: "A Helm release fails to deploy due to missing dependencies. What could resolve this?", options: ["Use helm init", "Use helm dependency update", "Recreate the release", "Restart Tiller"], answer: 1 },
        { question: "A Helm release is in a failed state. What is the best way to debug this?", options: ["Check values.yaml", "Check Helm logs", "Rollback release", "Restart deployment"], answer: 1 },
        { question: "What is the purpose of Kubernetes Operators?", options: ["To manage clusters", "To automate application lifecycle management", "To schedule pods", "To log events"], answer: 1 },
        { question: "What does an Operator typically use to manage application states?", options: ["Deployments", "Custom Resource Definitions (CRDs)", "Pods", "Secrets"], answer: 1 },
        { question: "How do Operators differ from controllers in Kubernetes?", options: ["Operators work with CRDs", "Operators are built-in", "Controllers are custom", "Operators handle logs"], answer: 0 },
        { question: "What is the main benefit of using Operators?", options: ["Simplify logging", "Enhance resource allocation", "Automate operational tasks", "Reduce networking latency"], answer: 2 },
        { question: "How do you create a Custom Resource Definition (CRD) for an Operator?", options: ["kubectl create crd", "kubectl apply -f", "kubectl set crd", "kubectl generate crd"], answer: 1 },
        { question: "Which tool is commonly used to build Kubernetes Operators?", options: ["Helm", "Kubebuilder", "Terraform", "Minikube"], answer: 1 },
        { question: "How do you view all custom resources defined in a Kubernetes cluster?", options: ["kubectl get crds", "kubectl list crds", "kubectl get operators", "kubectl describe crds"], answer: 0 },
        { question: "An Operator is not reconciling the application's state. What could be the issue?", options: ["Incorrect RBAC permissions", "Cluster is down", "Missing pod labels", "Node taints applied"], answer: 0 },
        { question: "A Custom Resource (CR) is not being managed by the Operator. What might resolve this?", options: ["Restart the cluster", "Update CRD spec", "Reinstall the Operator", "Add network policies"], answer: 1 },
        { question: "What is the primary role of Kubernetes in a CI/CD pipeline?", options: ["Log management", "Container orchestration", "Test execution", "Code deployment"], answer: 1 },
        { question: "Which tool is commonly integrated with Kubernetes for CI/CD workflows?", options: ["Jenkins", "Prometheus", "Minikube", "Kube-proxy"], answer: 0 },
        { question: "How does Kubernetes enable blue/green deployments in CI/CD pipelines?", options: ["By using ConfigMaps", "By managing replicas", "By leveraging Services and Deployments", "By using CRDs"], answer: 2 },
        { question: "How do you deploy an application to Kubernetes as part of a CI/CD pipeline?", options: ["Use kubectl commands", "Apply ConfigMaps", "Create a Service", "Modify network policies"], answer: 0 },
        { question: "How do you automate deployment updates using Kubernetes?", options: ["Use Helm", "Use Jenkins with kubectl", "Use a Deployment strategy", "All of the above"], answer: 3 },
        { question: "A CI/CD pipeline fails to deploy to Kubernetes. What could be the issue?", options: ["Missing RBAC roles", "Pod labels missing", "Service not created", "Storage class not defined"], answer: 0 },
        { question: "A deployment update fails during a rolling update. What might resolve this?", options: ["Increase replica count", "Check readiness probes", "Use a different namespace", "Restart cluster"], answer: 1 },
        { question: "What is the first step in troubleshooting a failed pod?", options: ["Check logs", "Restart pod", "Delete pod", "Recreate pod"], answer: 0 },
        { question: "Which tool is commonly used for troubleshooting Kubernetes clusters?", options: ["Fluentd", "Helm", "kubectl debug", "etcd"], answer: 2 },
        { question: "What is a common cause of 'ImagePullBackOff' errors in Kubernetes?", options: ["Missing PVC", "Incorrect image name", "Pod labels missing", "RBAC misconfiguration"], answer: 1 },
        { question: "How do you view detailed pod events for troubleshooting?", options: ["kubectl logs", "kubectl describe pod", "kubectl events", "kubectl get logs"], answer: 1 },
        { question: "How do you troubleshoot a node marked as 'NotReady'?", options: ["Restart kube-proxy", "Check kubelet logs", "Recreate node", "Check node labels"], answer: 1 },
        { question: "A Service is not routing traffic to the pods. What could be the cause?", options: ["Missing node selector", "Incorrect labels on pods", "Storage issue", "Cluster down"], answer: 1 },
        { question: "A pod is stuck in 'Pending' state. What might resolve the issue?", options: ["Add node taints", "Increase cluster capacity", "Restart pod", "Check deployment spec"], answer: 1 },
        { question: "How does a canary deployment help in Kubernetes?", options: ["Rollbacks faster", "Partial traffic routing", "Cluster scaling", "Pod scaling"], answer: 1 },
        { question: "Which deployment strategy is best suited for zero-downtime updates?", options: ["Recreate", "Rolling update", "Blue/Green", "Canary"], answer: 2 },
        { question: "What is a potential drawback of using a Recreate deployment strategy?", options: ["Requires more storage", "Downtime during updates", "Increased network load", "Higher costs"], answer: 1 },
        { question: "How do you configure a rolling update for a Kubernetes Deployment in YAML?", options: ["Specify replicas", "Set updateStrategy to RollingUpdate", "Add imagePullPolicy", "Add maxSurge"], answer: 1 },
        { question: "How do you implement a Blue/Green deployment in Kubernetes?", options: ["Use multiple Deployments", "Use multiple namespaces", "Use multiple Services", "All of the above"], answer: 3 },
        { question: "A rolling update fails halfway through. What could resolve the issue?", options: ["Check readiness probes", "Restart the cluster", "Recreate pods", "Check resource limits"], answer: 0 },
        { question: "A canary deployment leads to increased latency. What might resolve this?", options: ["Adjust resource limits", "Scale the canary replica", "Change deployment strategy", "Add ConfigMaps"], answer: 1 }
    ]
};

let currentQuiz = [];
let currentIndex = 0;
let score = 0;
let quizType = '';

// Elements
const homeScreen = document.getElementById('home-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const progressText = document.getElementById('progress-text');
const progressBarFill = document.getElementById('progress-bar-fill');
const quizTitle = document.getElementById('quiz-title');
const nextBtn = document.getElementById('next-btn');
const finalScore = document.getElementById('final-score');
const totalQuestions = document.getElementById('total-questions');
const resultMessage = document.getElementById('result-message');
const resultEmoji = document.getElementById('result-emoji');

// Init
document.getElementById('start-devops').addEventListener('click', () => startQuiz('devops'));
document.getElementById('start-k8s').addEventListener('click', () => startQuiz('k8s'));
nextBtn.addEventListener('click', showNextQuestion);
document.getElementById('back-btn').addEventListener('click', () => {
    quizScreen.classList.remove('active');
    homeScreen.classList.add('active');
});
document.getElementById('restart-btn').addEventListener('click', () => {
    resultScreen.classList.remove('active');
    homeScreen.classList.add('active');
});

function startQuiz(type) {
    quizType = type;
    // Shuffle and pick 15-20 questions or show all? 
    // Given the request is "put all the questions", I'll show a subset of 20 at a time for better UX, 
    // or just show all but that might be overwhelming.
    // I'll show all but in a manageable way.
    currentQuiz = [...quizzes[type]].sort(() => 0.5 - Math.random()); // Shuffle for replayability
    currentIndex = 0;
    score = 0;

    quizTitle.innerText = type === 'devops' ? 'DevOps Essentials' : 'Kubernetes Mastery';

    homeScreen.classList.remove('active');
    quizScreen.classList.add('active');

    loadQuestion();
}

function loadQuestion() {
    const q = currentQuiz[currentIndex];
    questionText.innerText = q.question;
    optionsContainer.innerHTML = '';
    nextBtn.classList.add('hidden');

    // Update progress
    progressText.innerText = `Question ${currentIndex + 1} of ${currentQuiz.length}`;
    const progressPercent = ((currentIndex) / currentQuiz.length) * 100;
    progressBarFill.style.width = `${progressPercent}%`;

    q.options.forEach((option, index) => {
        const btn = document.createElement('button');
        btn.classList.add('option-btn');
        btn.innerHTML = `<span class="option-label">${String.fromCharCode(65 + index)}</span> <span>${option}</span>`;
        btn.addEventListener('click', () => selectOption(index));
        optionsContainer.appendChild(btn);
    });
}

function selectOption(index) {
    const q = currentQuiz[currentIndex];
    const buttons = optionsContainer.querySelectorAll('.option-btn');

    if (buttons[0].classList.contains('locked')) return;

    buttons.forEach((btn, i) => {
        btn.classList.add('locked');
        if (i === q.answer) {
            btn.classList.add('correct');
        } else if (i === index) {
            btn.classList.add('wrong');
        }
    });

    if (index === q.answer) {
        score++;
    }

    nextBtn.classList.remove('hidden');
}

function showNextQuestion() {
    currentIndex++;
    if (currentIndex < currentQuiz.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    quizScreen.classList.remove('active');
    resultScreen.classList.add('active');

    finalScore.innerText = score;
    totalQuestions.innerText = currentQuiz.length;

    const percentage = (score / currentQuiz.length) * 100;

    if (percentage === 100) {
        resultEmoji.innerText = '🔥';
        resultMessage.innerText = "Perfect! You're a certified Cloud Expert!";
    } else if (percentage >= 80) {
        resultEmoji.innerText = '🚀';
        resultMessage.innerText = "Excellent! You have a deep understanding of the material.";
    } else if (percentage >= 60) {
        resultEmoji.innerText = '👍';
        resultMessage.innerText = "Great job! You have a solid grasp of the concepts.";
    } else if (percentage >= 40) {
        resultEmoji.innerText = '📚';
        resultMessage.innerText = "Good effort. A bit more review and you'll be a master!";
    } else {
        resultEmoji.innerText = '💡';
        resultMessage.innerText = "Keep learning! Continuous improvement is key in DevOps.";
    }
}
